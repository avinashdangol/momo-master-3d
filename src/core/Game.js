import * as THREE from 'three';
import { CookingSystem, Stage } from '../cooking/CookingSystem.js';
import { AudioManager } from '../audio/AudioManager.js';
import { CustomerState, CustomerSystem } from '../customers/CustomerSystem.js';
import { CUSTOMERS } from '../data/config.js';
import { DAY } from '../data/day.js';
import { EXTRAS, INGREDIENTS, SAUCES } from '../data/recipes.js';
import { REPLIES } from '../data/replies.js';
import { FOODS } from '../data/food.js';
import { REST, RIDES } from '../data/rides.js';
import { Business } from '../economy/Business.js';
import { EconomyManager } from '../economy/EconomyManager.js';
import { Home } from '../progress/Home.js';
import { Goals } from '../progress/Goals.js';
import { Rest } from '../progress/Rest.js';
import { Streak } from '../progress/Streak.js';
import { RANK_TIPS, RANKS } from '../data/goals.js';
import { browserStorage, SaveManager } from '../save/SaveManager.js';
import { Atmosphere } from '../scenes/Atmosphere.js';
import { CustomerView } from '../scenes/CustomerView.js';
import { HANDOVER } from '../scenes/places.js';
import { nextFrame, SceneManager } from '../scenes/SceneManager.js';
import { StallExtras } from '../scenes/StallExtras.js';
import { StallScene } from '../scenes/StallScene.js';
import { StreetLife } from '../scenes/StreetLife.js';
import { Explorer } from '../scenes/Explorer.js';
import { HomeRoom } from '../scenes/HomeRoom.js';
import { Mirror } from '../scenes/Mirror.js';
import { createOwner } from '../data/owner.js';
import { Market } from '../economy/Market.js';
import { Shelf } from '../scenes/keepsakes.js';
import { createStreet } from '../scenes/StreetScene.js';
import { Helpers } from '../staff/Helpers.js';
import { rupees } from '../ui/dom.js';
import { t } from '../ui/i18n.js';
import { line, orderOf } from '../ui/lines.js';
import { UIManager } from '../ui/UIManager.js';
import { DayClock, festivalOn, rainsOn } from '../world/DayClock.js';
import { EventBus } from './EventBus.js';
import { GameEvent } from './events.js';
import { CITIES } from '../data/shop.js';
import { musicAt } from '../data/music.js';
import { BOAT_PRICE } from '../data/pokhara.js';
import { fillScreen, isPhone, keepLandscape, ScreenLock, toggleFullScreen, vibrate } from './device.js';
import { InputManager } from './InputManager.js';
import { Loop } from './Loop.js';
import { LENGTH, shotAt } from '../scenes/introShots.js';
import { PerformanceReadout } from './PerformanceReadout.js';

/** How long the receipt stays on screen, in game seconds. */
const RECEIPT_SECONDS = 6;

/** How long an order stays in the speech bubble. After that it is only on the ticket. */
const ORDER_SECONDS = 6;
const ANSWER_SECONDS = 3;
const DRINKS = new Set(['tea', 'coffee', 'soda', 'lassi']);
/** How long the goals stay on screen when the day begins. */
const GOAL_SECONDS = 6;
/** How far a finger may miss an object, in pixels. */
const TOUCH_REACH = 64;

/** What the camera looks at on a narrow screen: the middle of the work, in metres along the counter. */
const FOCUS = {
  [Stage.IDLE]: -0.2, [Stage.INGREDIENTS]: -0.95, [Stage.MIXING]: -0.6, [Stage.FOLDING]: -0.95, [Stage.LOADING]: 0.1,
  [Stage.STEAMING]: 0.9, [Stage.PLATING]: 0.95, [Stage.FINISHING]: 0.6, [Stage.SERVED]: -0.1,
};

/** Which objects do the main action in each stage. The first one gets the guide arrow. */
const TARGETS = {
  [Stage.MIXING]: ['mixingBowl'],
  [Stage.FOLDING]: ['mixingBowl', 'tray'],
  [Stage.LOADING]: ['steamer', 'tray'],
  [Stage.STEAMING]: ['steamer'],
  [Stage.PLATING]: ['plate', 'steamer'],
  [Stage.FINISHING]: ['plate'],
};

/** Connects the rules, the 3D scene, the interface and the input. */
/** From where to where things fade away in the distance. The river and the mountains lie in clearer air than a narrow street. */
const SIGHT = { highland: { from: 80, to: 200, low: true }, riverside: { from: 60, to: 190, low: true }, lakeside: { from: 70, to: 190, low: true }, street: { from: 7, to: 36 }, basantapur: { from: 45, to: 190, low: true }, chitwan: { from: 16, to: 75 }, namche: { from: 16, to: 90 } };

/** The wide scenes that one can walk through, and the city each belongs to. */
const OPEN = { basantapur: 'kathmandu', lakeside: 'pokhara', riverside: 'chitwan', highland: 'namche' };
const openScene = (city) => Object.keys(OPEN).find((scene) => OPEN[scene] === city);

export class Game {
  constructor(canvas, uiRoot) {
    this.bus = new EventBus();
    this.cooking = new CookingSystem(this.bus);
    this.economy = new EconomyManager(this.bus);
    // Before everything else that listens, so the row already counts the plate that is being served.
    this.streak = new Streak(this.bus);
    this.goals = new Goals(this.bus, this.streak);
    this.rest = new Rest(this.bus);
    this.home = new Home();
    this.market = new Market(this.economy);
    this.phone = isPhone();
    this.screenLock = new ScreenLock();
    this.screen = 'menu';
    /** Seconds since the intro began, or null when it is over. */
    this.introTime = null;
    /** The row of perfect plates each guest was part of, for the receipt. */
    this.servedStreaks = new WeakMap();
    this.business = new Business(this.economy);
    this.clock = new DayClock();
    this.helpers = new Helpers();
    this.customers = new CustomerSystem(this.bus, { conditions: this.#conditions() });
    this.save = new SaveManager(browserStorage());
    this.audio = new AudioManager(this.save.loadSettings(!this.phone));
    this.labelPoint = new THREE.Vector3();
    this.speechPoint = new THREE.Vector3();

    this.view = new SceneManager(canvas, { phone: this.phone });
    this.stall = new StallScene();
    this.streetLife = this.roadside = new StreetLife();
    this.extras = new StallExtras();
    this.shelf = new Shelf();
    this.atmosphere = new Atmosphere(this.view);
    this.view.scene.add(this.streetLife.root, this.stall.root, this.extras.root, this.shelf.root, this.atmosphere.root);
    const { fog, reflections } = this.audio.settings;
    Object.assign(this.view.effects, { fog, reflections });
    this.customerView = new CustomerView(this.stall);
    this.customerView.simple = this.phone;
    this.view.scene.add(this.customerView.root);
    this.view.onSimplify((level) => {
      if (level >= 2) this.customerView.simple = true;
      this.sparse = level >= 3;
      if (this.sparse) this.#thinOut(this.streetLife);
    });
    this.view.onResize((height) => this.stall.steam.setViewportHeight(height));

    this.ui = new UIManager(uiRoot, {
      start: () => { fillScreen(this.audio.settings.landscape); this.startNewGame(); },
      continueGame: () => { fillScreen(this.audio.settings.landscape); this.play(this.save.loadProgress() ?? {}); },
      confirmNew: () => this.play({}),
      settings: (change) => this.changeSettings(change),
      fullScreen: toggleFullScreen,
      landscape: () => this.changeSettings({ landscape: !this.audio.settings.landscape }),
      menu: () => this.openMenu(),
      pause: () => this.pause(),
      resume: () => this.resume(),
      place: (place) => this.choosePlace(place),
      walk: () => this.takeBreak(),
      backToWork: () => this.backToWork(),
      look: (dx, dy) => this.explorer?.look(dx, dy),
      act: () => this.act(),
      ride: (id) => this.ride(id),
      openMap: () => this.openMap(),
      go: (target) => this.goTo(target),
      settle: (x, y) => this.settle(x, y),
      closeMap: () => this.closeMap(),
      sleep: () => this.sleep(),
      leaveRoom: () => this.leaveRoom(),
      goOut: () => this.goOut(),
      openWardrobe: () => this.openWardrobe(),
      dress: (choice) => this.dress(choice),
      askPrice: (good) => this.askPrice(good),
      haggle: () => this.haggle(),
      buyGood: () => this.buyGood(),
      leaveShop: () => this.leaveShop(),
      spin: (dx) => this.mirror.spin(dx),
      closeWardrobe: () => this.closeWardrobe(),
      ingredient: (id) => this.cooking.selectIngredient(id),
      achar: (sauce) => this.cooking.addAchar(sauce),
      extra: (id) => this.cooking.addExtra(id),
      reply: (tone) => this.customers.reply(tone),
      openShop: () => this.openShop(),
      closeShop: () => this.closeShop(),
      openBoard: () => this.openBoard(),
      closeBoard: () => this.setScreen('playing'),
      buy: (id) => this.buy(id),
      nextDay: () => this.startDay(),
      travel: (city) => this.travel(city),
      primaryDown: () => this.primaryAction(),
      primaryClick: () => {
        // Without a pointer there is nothing to hold, so mixing switches on and off instead.
        if (this.cooking.stage === Stage.MIXING) this.cooking.setMixing(!this.cooking.mixing);
        else this.primaryAction();
      },
    });
    const saved = this.save.loadProgress();
    if (saved) this.business.load(saved);
    this.#showBusiness();
    this.ui.setMoney(this.economy.money);
    this.ui.showSettings(this.audio.settings);
    this.#showPlaces();
    this.ui.walk.listen(canvas, () => this.screen === 'walking');
    this.ui.showSave(saved);
    this.ui.showScreen('menu'); // After showSave, so the keyboard focus lands on a visible button.
    // Browsers allow sound only after the player does something.
    for (const type of ['pointerdown', 'keydown']) window.addEventListener(type, () => this.audio.unlock(), true);
    uiRoot.addEventListener('click', (event) => { if (event.target.closest('button')) this.audio.play('click'); });

    this.input = new InputManager({
      canvas, camera: this.view.camera, interactive: this.stall.interactive,
      handlers: {
        onHover: (id) => this.hover(id),
        nearest: (x, y, hit) => this.nearest(x, y, hit),
        onObjectDown: (id) => this.useObject(id),
        onRelease: () => this.cooking.setMixing(false),
        onKeyDown: (event) => this.keyDown(event),
        onKeyUp: (event) => this.keyUp(event),
      },
    });

    this.#connectEvents();
    this.#showCity();
    const query = new URLSearchParams(location.search);
    /** Testing aids: ?debug shows performance and opens the game to the console as `game`, and ?debug&speed=4 runs the game four times as fast. */
    this.speed = 1;
    if (query.has('debug')) {
      window.game = this;
      this.readout = new PerformanceReadout(this.view.renderer);
      this.speed = Math.min(8, Math.max(1, Number(query.get('speed')) || 1));
    }
    // Whoever asked their device for less movement goes straight to the start screen, and so do the tests.
    if (query.has('intro') || !(query.has('debug') || matchMedia('(prefers-reduced-motion: reduce)').matches)) this.#openIntro();
    this.loop = new Loop((delta) => this.frame(delta));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.pause();
        this.loop.stop();
      } else if (this.graphicsReady) this.loop.start();
    });
    canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault(); // Allows the browser to restore the graphics.
      this.pause();
      this.loop.stop();
      this.graphicsReady = false;
      this.preparation = null;
      this.ui.showToast(t('error.context'));
    });
    canvas.addEventListener('webglcontextrestored', () => this.#prepareGraphics());
    this.#prepareGraphics();
  }

  /** The menu works at once. The 3D picture appears when the graphics card is ready. */
  async #prepareGraphics() {
    const preparation = this.preparation = this.view.prepare();
    this.ui.setLoading(true);
    // If this fails, the shaders are compiled on first use instead: slower to start, but it works.
    await preparation.catch((error) => console.error(error));
    // The graphics may have been reset meanwhile. Then a newer preparation takes over.
    if (this.preparation !== preparation) return;
    this.graphicsReady = true;
    this.ui.setLoading(false);
    this.view.renderer.domElement.classList.add('ready');
    if (!document.hidden) this.loop.start();
  }

  /** What the customers notice of the day and of the player's purchases. */
  #conditions() {
    const { business, clock, goals, streak, rest } = this;
    return {
      get seats() { return business.seats; },
      get patience() { return business.patience; },
      get tips() { return business.tips * clock.tips * goals.tips * rest.tips; },
      get streakTip() { return streak.tip; },
      get queue() { return clock.rush ? DAY.rushQueue : 0; },
      chooseOrder: (random) => business.chooseOrder(random, clock.raining),
    };
  }

  #connectEvents() {
    const { bus, stall, ui, cooking, audio } = this;
    bus.on(GameEvent.STAGE_CHANGED, ({ stage }) => {
      ui.showStage(cooking);
      ui.updateProgress(cooking); // At once, or the last plate's temperature shows for a moment.
      this.hover(null);
      // The order is on the ticket, so the bubble no longer needs to cover the steamer.
      if (stage === Stage.MIXING && this.line === 'order') this.#say(null);
      if (stage === Stage.STEAMING) stall.loadSteamer();
      if (stage === Stage.STEAMING || stage === Stage.PLATING) audio.play('lid');
      if (stage === Stage.PLATING) {
        stall.openSteamer();
        if (cooking.quality === 'perfect') {
          stall.sparkle('steamer');
          audio.play('perfect');
          this.#pop(t('pop.perfect'), 'steamer', 'gold');
          this.#buzz([20, 40, 30]);
        } else this.#pop(t(`quality.${cooking.quality}`), 'steamer', cooking.quality === 'good' ? 'green' : 'plain');
      }
      this.view.lookAt(FOCUS[stage]);
      if (stage === Stage.FINISHING) stall.plateMomos();
      if (stage === Stage.STEAMING || stage === Stage.PLATING) audio.play('steam');
      if (stage === Stage.FINISHING) audio.play('plate');
    });
    bus.on(GameEvent.INGREDIENT_SELECTED, ({ id }) => {
      stall.addIngredient(id);
      ui.markIngredient(id);
      audio.play(id === 'chicken' || id === 'buffalo' ? 'meat' : id);
      this.#buzz(12);
    });
    bus.on(GameEvent.INGREDIENT_REJECTED, ({ id, reason }) => {
      stall.shake(`ingredient:${id}`);
      audio.play('wrong');
      const name = t(`ingredient.${id}`);
      ui.showToast(t(`feedback.${reason}`, { ingredient: reason === 'wrong' ? name.toLowerCase() : name }));
    });
    bus.on(GameEvent.MOMO_FOLDED, ({ from, to, neat, neatFolds }) => {
      stall.foldMomos(from, to, neat);
      audio.play('fold', neat ? neatFolds : 0);
      if (neat) {
        this.#buzz(18);
        const all = to === cooking.recipe.portionSize && neatFolds * 2 === to;
        this.#pop(all ? t('fold.all') : neatFolds > 1 ? t('fold.neat_row', { count: neatFolds }) : t('fold.neat'), 'tray', all ? 'gold' : 'green');
      }
      ui.refreshPrompt(cooking);
    });
    bus.on(GameEvent.ACHAR_ADDED, ({ sauce }) => {
      stall.addAchar(sauce);
      audio.play('achar');
      ui.refreshPrompt(cooking);
    });
    bus.on(GameEvent.EXTRA_ADDED, ({ id }) => {
      stall.addExtra(id);
      audio.play(DRINKS.has(id) ? 'pour' : 'plate');
      ui.markExtra();
      ui.refreshPrompt(cooking);
    });
    bus.on(GameEvent.EXTRA_REJECTED, ({ id }) => {
      audio.play('wrong');
      ui.showToast(t('feedback.wrong_extra', { extra: t(`extra.${id}`) }));
    });
    bus.on(GameEvent.CUSTOMER_TALKED, ({ visit, topic }) => {
      // The order was already said while walking up to the counter.
      if (topic !== 'order') this.#say(visit, topic, ORDER_SECONDS);
      ui.showReplies(Object.fromEntries(REPLIES.tones.map(({ id }) => [id, this.#reply(visit, topic, id)])));
    });
    bus.on(GameEvent.CUSTOMER_ANSWERED, ({ visit, liked }) => {
      this.#say(visit, liked ? 'liked' : 'other', ANSWER_SECONDS);
      audio.play(liked ? 'happy' : 'click');
      if (liked) ui.showToast(t('reply.liked', { name: visit.customer.name }));
    });
    bus.on(GameEvent.ORDER_SERVED, (result) => {
      stall.serve(HANDOVER, CUSTOMERS.seconds.receiving * 0.9);
      audio.play('plate');
      this.customers.serve(result);
      this.servedStreaks.set(this.customers.current, this.streak.count);
      if (this.streak.count > 1) this.#pop(t('pop.streak', { count: this.streak.count }), 'plate', 'gold');
    });
    bus.on(GameEvent.CUSTOMER_STATE_CHANGED, (change) => this.#customerChanged(change));
    bus.on(GameEvent.ORDER_PLACED, ({ visit: { customer } }) => {
      const recipe = this.business.prepare(customer.recipeId, customer.extra);
      stall.prepare(recipe);
      ui.showOrder(recipe, customer);
      cooking.start(recipe, customer.sauce, customer.extra);
    });
    bus.on(GameEvent.ORDER_CANCELLED, ({ visit }) => {
      this.#say(visit, 'left');
      audio.play('sad');
      this.#clearCounter('prompt.customer_left');
      this.#saveProgress();
    });
    bus.on(GameEvent.CUSTOMER_PAID, (result) => {
      this.#say(result.visit, result.mood);
      ui.showReceipt({ ...result, streak: this.servedStreaks.get(result.visit) });
      this.receiptTime = RECEIPT_SECONDS;
      if (result.total > 0) {
        stall.showCoins(4 + result.stars * 2, this.customerView.speechAnchor(result.visit));
        audio.play('coins');
        const point = this.#onScreen(this.customerView.speechAnchor(result.visit, new THREE.Vector3()));
        ui.pop(`+ Rs. ${result.total}`, point.x, point.y, 'money-pop');
      }
      audio.play(result.mood === 'unhappy' ? 'sad' : 'happy');
      this.#saveProgress();
    });
    bus.on(GameEvent.GOAL_REACHED, ({ goal, newRank }) => {
      this.economy.earn(goal.reward);
      ui.showToast(newRank
        ? t('rank.up', { rank: t(`rank.${newRank}`), percent: Math.round(this.goals.rank * RANK_TIPS * 100) })
        : t('goal.reached', { amount: goal.reward }), 3200);
      audio.play('goal');
      this.#buzz([30, 50, 30, 50, 60]);
      this.#showGoals();
    });
    // After the goals themselves have counted.
    for (const event of [GameEvent.CUSTOMER_PAID, GameEvent.ORDER_SERVED, GameEvent.MOMO_FOLDED, GameEvent.CUSTOMER_ANSWERED, GameEvent.ORDER_CANCELLED]) bus.on(event, () => this.#showGoals());
    bus.on(GameEvent.MONEY_CHANGED, ({ money, change }) => ui.setMoney(money, change));
  }

  // ---------- Screens ----------

  /** Asks first when a new game would erase something. */
  startNewGame() {
    if (this.save.loadProgress()) this.ui.askNewGame();
    else this.play({});
  }

  play(progress) {
    this.#endWalk();
    this.economy.load(progress);
    // Basantapur is in Kathmandu. Whoever stood in another city comes back for it.
    this.business.load(this.place === 'basantapur' ? { ...progress, city: 'kathmandu' } : progress);
    this.streak.load(progress);
    this.goals.load(progress);
    this.rest.load(progress);
    this.home.load(progress);
    this.market.load(progress);
    this.#showCity();
    this.#showBusiness();
    this.startDay();
  }

  startDay() {
    this.economy.startDay();
    this.clock.start(this.business.day);
    this.rest.startDay();
    this.closing = this.wasRush = false;
    this.servedStreaks = new WeakMap();
    const prices = this.business.recipes.map(({ id }) => this.business.prepare(id).price);
    this.goals.start(this.business.day, { price: prices.reduce((a, b) => a + b) / prices.length, cook: this.business.owns('cook') });
    this.#showGoals();
    this.#saveProgress();
    this.#say(null);
    this.customerView.clear();
    this.ui.hideReceipt();
    this.#clearCounter('prompt.customer_coming');
    this.customers.start(this.economy.platesServed);
    this.setScreen('playing');
    this.ui.showGoalCard(true);
    this.goalTime = GOAL_SECONDS;
  }

  /** Follows the clock: rush hour, closing time and the end of the day. */
  #updateDay(step) {
    const { clock, customers } = this;
    clock.update(step);
    if (clock.rush && !this.wasRush) {
      this.ui.showToast(t('toast.rush'));
      this.audio.play('rush');
    }
    this.wasRush = clock.rush;
    if (!clock.closed) return;
    if (!this.closing) {
      this.closing = true;
      customers.close();
      this.ui.showToast(t('toast.closing'));
      this.ui.setWaitingText('event.closing', this.cooking);
    }
    if (customers.empty) this.#endDay();
  }

  #endDay() {
    this.goals.finish(this.economy.today);
    this.summary = { ...this.business.endDay(), goals: { list: this.goals.list, done: this.goals.done, earned: this.goals.earned }, best: this.streak.best };
    this.#say(null);
    this.#clearCounter(null);
    this.#saveProgress();
    this.#showSummary();
  }

  #showSummary() {
    const { business, economy } = this;
    this.ui.summary.show(this.summary, {
      money: economy.money, city: this.scene, otherCities: this.place === 'street' ? business.otherCities : [],
      rankText: this.#rankText(),
      canGoOut: Boolean(openScene(business.city)),
      tomorrow: festivalOn(business.day) ?? (rainsOn(business.day) ? 'rain' : null),
    });
    this.setScreen('summary');
  }

  #rankText() {
    const { goals } = this;
    const rank = t(`rank.${RANKS[goals.rank].id}`);
    return goals.missing === null ? t('rank.top', { rank }) : t('rank.next', { rank, count: goals.missing });
  }

  #showGoals() {
    this.ui.showGoals(this.goals, this.#rankText());
  }

  #buzz(pattern) {
    if (this.audio.settings.vibration) vibrate(pattern);
  }

  /** From a place in the scene to pixels. */
  #onScreen(point) {
    point.project(this.view.camera);
    const { width, height } = this.view.size;
    return { x: ((point.x + 1) / 2) * width, y: ((1 - point.y) / 2) * height };
  }

  #pop(text, id, kind) {
    const { x, y } = this.#onScreen(this.stall.anchor(id, new THREE.Vector3()));
    this.ui.pop(text, x, y, kind);
  }

  /** The usable object closest to a touch, or null when the finger was nowhere near one. */
  nearest(x, y, hit) {
    if (this.isUsable(hit)) return hit;
    let best = null, reach = TOUCH_REACH;
    for (const [id, group] of this.stall.interactive) {
      if (id === 'board' || !group.visible || !this.isUsable(id)) continue;
      const point = this.#onScreen(group.position.clone().setY(group.position.y + 0.12));
      const distance = Math.hypot(point.x - x, point.y - y);
      if (distance < reach) [best, reach] = [id, distance];
    }
    return best;
  }

  /** Whether the stall stands in a town that one can walk through. */
  get #open() {
    return this.scene in OPEN;
  }

  /** Breaks are for the square of Basantapur, and for the cities outside Kathmandu that have a map. */
  get #hasBreaks() {
    return this.#open || (this.business.city !== 'kathmandu' && Boolean(openScene(this.business.city)));
  }

  travel(city) {
    if (!this.business.travel(city)) return;
    this.#showCity();
    this.#showBusiness();
    this.#saveProgress();
    this.#showSummary();
  }

  openShop() {
    if (!['playing', 'summary', 'board'].includes(this.screen)) return;
    this.cooking.setMixing(false);
    this.shopFrom = this.screen === 'summary' ? 'summary' : 'playing';
    this.#refreshShop();
    this.setScreen('shop');
  }

  /** The menu in large letters. The game waits meanwhile. */
  openBoard() {
    if (this.screen !== 'playing') return;
    this.cooking.setMixing(false);
    const { dishes, extras } = this.business.board;
    this.ui.board.show({
      dishes: dishes.map((dish) => ({ ...dish, name: t(`recipe.${dish.id}`) })),
      extras: extras.map((extra) => ({ ...extra, name: t(`extra.${extra.id}`) })),
    });
    this.setScreen('board');
  }

  closeShop() {
    if (this.shopFrom === 'summary') this.#showSummary();
    else this.setScreen('playing');
  }

  #refreshShop() {
    this.ui.shop.show(this.business, this.economy.money, t(this.shopFrom === 'summary' ? 'shop.back' : 'shop.close'));
  }

  buy(id) {
    if (!this.business.buy(id)) return;
    this.audio.play('coins');
    this.#showBusiness();
    this.#saveProgress();
    this.#refreshShop();
    // The button just pressed may be switched off now, which would lose the keyboard focus.
    if (document.activeElement === document.body) this.ui.shop.closeButton.focus();
  }

  /** Shows purchases in the 3D scene and the interface. */
  #showBusiness() {
    const { business } = this;
    this.stall.showBusiness({
      sauces: business.sauces, steamerLevel: business.level('steamer'),
      dishes: business.board.dishes.map((dish) => ({ ...dish, name: t(`recipe.${dish.id}`), price: t('hud.money', { amount: dish.price }) })),
    });
    this.extras.show(Object.fromEntries(['tables', 'stall', 'tea', 'cook', 'waiter'].map((id) => [id, business.level(id)])));
    this.shelf.show(this.market.owned, this.#open);
    this.ui.setSauces(business.sauces);
    this.ui.setExtras(business.extras);
    this.ui.refreshPrompt(this.cooking);
    this.view.refreshShadows();
  }

  /** Where one plays: 'street' is the stall at the roadside, 'basantapur' the one on the square. */
  get place() {
    return this.audio.settings.place;
  }

  /** What is around the stall: a city from CITIES, or a wide scene from OPEN. */
  get scene() {
    if (this.place === 'basantapur') return 'basantapur';
    return ((this.outing || this.away) && openScene(this.business.city)) || this.business.city;
  }

  /** The stall the start screen shows: street, basantapur, or a city where one has been bought. */
  get stallId() {
    return this.scene === 'kathmandu' ? 'street' : this.scene;
  }

  #showPlaces() {
    this.ui.showPlace(this.stallId, Object.keys(CITIES).filter((city) => this.business.owns(city)));
  }

  choosePlace(id) {
    if (this.screen !== 'menu' || id === this.stallId) return;
    const place = id === 'basantapur' ? id : 'street';
    this.audio.apply({ ...this.audio.settings, place });
    this.save.saveSettings(this.audio.settings);
    const saved = this.save.loadProgress();
    if (place === 'street' && this.business.travel(id === 'street' ? 'kathmandu' : id) && saved) this.save.saveProgress({ ...saved, city: this.business.city });
    this.#showPlaces();
    this.#showCity();
    this.#showBusiness();
  }

  // ---------- The opening ----------

  #openIntro() {
    this.introTime = 0;
    this.skipIntro = (event) => {
      // Tab and the like belong to the browser.
      if (event?.type === 'keydown' && !['Enter', ' ', 'Escape'].includes(event.key)) return;
      event?.preventDefault();
      event?.stopPropagation();
      this.#endIntro();
    };
    window.addEventListener('keydown', this.skipIntro, true);
    this.ui.openIntro(this.skipIntro);
  }

  #endIntro() {
    if (this.introTime === null) return;
    this.introTime = null;
    window.removeEventListener('keydown', this.skipIntro, true);
    this.view.setShot(null);
    this.ui.closeIntro();
  }

  #playIntro() {
    // By the real clock, so that it takes no longer on a slow device. The houses of Basantapur may still be on their way.
    const now = performance.now(), passed = (now - (this.introClock ?? now)) / 1000;
    this.introClock = now;
    if (!this.opening) this.introTime += Math.min(passed, 0.5);
    if (this.introTime >= LENGTH) return this.#endIntro();
    const { shot, share, title, dark } = shotAt(this.introTime);
    this.view.setShot(shot, share);
    this.stall.steam.spawn();
    this.ui.intro.show({ title, dark: this.opening ? 1 : dark, words: shot.words && (shot.words === 'place' ? t(`intro.${this.stallId}`) : t(`intro.${shot.words}`)) });
  }

  /** Slow devices get by with fewer people and vehicles. */
  #thinOut(life) {
    life.traffic.limit = life.walking.limit = this.#open ? 5 : 2;
  }

  /** The houses of a town are built the first time somebody goes there. */
  async #openDistrict() {
    const { scene } = this, name = OPEN[scene];
    this.loadings ??= {};
    this.opening = true;
    this.ui.setLoading(true);
    try {
      const options = { size: this.phone ? 256 : 512, pause: nextFrame, reach: this.phone ? 130 : 190 };
      this.districtLoading = this.loadings[name] ??= name === 'kathmandu'
        ? import('../scenes/basantapur/district.js').then(({ createDistrict }) => createDistrict(options))
        : import('../scenes/basantapur/town.js').then(({ createTown }) => createTown(name, options));
      const district = await this.districtLoading;
      if (this.scene !== scene) return;
      // Only one town at a time keeps its houses in memory.
      if (this.district !== district) this.district?.city?.clear();
      this.district = district;
      this.explorer ??= new Explorer(this.view.camera, this.district, createOwner(this.audio.settings));
      this.explorer.enter(this.district);
      // What can be seen from the stall is there from the start.
      while (this.scene === scene && this.district.city?.update(0, 0, 2)) await nextFrame();
      if (this.scene !== scene) return;
      this.view.scene.add(this.district.root, this.district.life.root, this.explorer.root);
      this.street.userData.glowing.push(this.district.town.userData.material);
      this.#useLife(this.district.life);
      this.atmosphere.setStreet(this.street, this.stall, this.district.hills.material);
      if (this.graphicsReady) await this.view.effects.compile();
    } catch (error) {
      // Without the town there is still the stall on an empty square.
      console.error(error);
      this.districtLoading = this.loadings[name] = null;
      this.ui.showToast(t('error.place'));
    } finally {
      this.opening = false;
      this.ui.setLoading(!this.graphicsReady);
      this.view.refreshShadows();
    }
  }

  #useLife(life) {
    if (this.streetLife !== life) this.streetLife.root.removeFromParent();
    this.streetLife = life;
    life.root.visible = true;
    this.view.scene.add(life.root);
    if (this.sparse) this.#thinOut(life);
  }

  #showCity() {
    const city = this.scene;
    if (this.street?.userData.city === city) return;
    const open = this.#open;
    this.view.setSight(SIGHT[city] ?? SIGHT.street);
    this.stall.root.visible = true;
    this.district?.root.removeFromParent();
    this.explorer?.root.removeFromParent();
    if (this.street) {
      const old = this.street;
      this.view.scene.remove(old);
      // The browser may still be preparing its shaders, when somebody comes and goes quickly.
      Promise.resolve(this.view.effects.compiling).then(() => old.traverse((object) => {
        object.geometry?.dispose();
        for (const kind of ['map', 'normalMap', 'roughnessMap', 'emissiveMap']) object.material?.[kind]?.dispose();
        object.material?.dispose();
      }));
    }
    this.street = createStreet(city);
    this.street.userData.city = city;
    this.view.scene.add(this.street);
    this.atmosphere.setStreet(this.street, this.stall);
    this.streetLife.root.visible = !open || this.streetLife !== this.roadside;
    if (open) this.#openDistrict();
    else this.#useLife(this.roadside);
    // No cars drive up to Namche.
    this.roadside.traffic.close(city === 'namche');
    this.view.refreshShadows();
  }

  /** Puts everything away. The next order starts with a clean counter. */
  #clearCounter(waitingText) {
    this.cooking.stop();
    this.stall.reset();
    this.view.refreshShadows();
    this.ui.hideOrder();
    this.ui.setWaitingText(waitingText, this.cooking);
  }

  /** The player's own words, in the language of the customer. */
  #reply({ customer: { type } }, topic, tone) {
    return line(`reply.${topic === 'order' ? `order.${type.id}` : topic}.${tone}`, type.speaks);
  }

  #say(visit, words, seconds = words === 'order' ? ORDER_SECONDS : Infinity) {
    this.speaker = visit;
    this.line = visit ? words : null;
    this.speechTime = seconds;
    if (!visit) return this.ui.say(null);
    this.customerView.speaks(visit);
    const { type } = visit.customer, said = line(`customer.${type.id}.${words}`, type.speaks, orderOf(visit.customer));
    this.ui.say(said);
    this.audio.play('bubble');
  }

  #customerChanged({ state, visit }) {
    this.customerView.change(visit, state);
    if (state === CustomerState.ARRIVING || state === CustomerState.STEPPING_UP) {
      this.ui.setWaitingText('prompt.customer_coming', this.cooking);
      this.audio.play('arrive');
    } else if (state === CustomerState.ORDERING) {
      this.#say(visit, 'order');
    } else if (state === CustomerState.RECEIVING) {
      if (this.speaker === visit) this.#say(null);
      this.ui.hideOrder();
      this.ui.setWaitingText('prompt.customer_served', this.cooking);
    } else if (state === CustomerState.EATING) {
      this.audio.play('eat');
    } else if (state === CustomerState.SEATING) {
      this.#clearCounter('prompt.customer_served');
    } else if (this.speaker === visit && (state === CustomerState.GONE || (state === CustomerState.LEAVING && visit.result))) {
      this.#say(null);
    }
  }

  #saveProgress() {
    // Say so once, so the player is not surprised later.
    if (!this.save.saveProgress({ ...this.economy.progress, ...this.business.progress, ...this.streak.progress, ...this.goals.progress, ...this.rest.progress, ...this.market.progress, ...this.home.progress }) && !this.saveWarned) {
      this.saveWarned = true;
      this.ui.showToast(t('error.save'));
    }
  }

  changeSettings(change) {
    const settings = { ...this.audio.settings, ...change };
    this.audio.apply(settings);
    this.save.saveSettings(settings);
    if ('landscape' in change) {
      keepLandscape(settings.landscape);
      this.ui.showSettings(settings);
    }
    const { effects } = this.view, before = effects.active;
    // Switching an effect on by hand is worth a new try on a slow device.
    if ('fog' in change || 'reflections' in change) effects.resting = false;
    effects.fog = settings.fog;
    effects.reflections = settings.reflections;
    if (effects.active === before || !this.graphicsReady) return;
    this.loop.stop();
    this.graphicsReady = false;
    this.#prepareGraphics();
  }

  openMenu() {
    this.#endWalk();
    this.customers.stop();
    this.customerView.clear();
    this.#say(null);
    this.#clearCounter(null);
    this.ui.showSave(this.save.loadProgress());
    this.#showPlaces();
    this.setScreen('menu');
  }

  /** From the start screen or from a pause: who the player is, and what they wear. */
  openWardrobe() {
    this.wardrobeFrom = this.screen;
    this.mirror ??= new Mirror();
    this.mirror.show(this.audio.settings);
    this.ui.wardrobe.show(this.audio.settings, this.market.owned);
    this.setScreen('wardrobe');
  }

  dress(choice) {
    this.changeSettings(choice);
    this.mirror.show(this.audio.settings);
    this.ui.wardrobe.show(this.audio.settings, this.market.owned);
  }

  closeWardrobe() {
    if (this.screen !== 'wardrobe') return;
    this.mirror.hide();
    this.explorer?.dress(createOwner(this.audio.settings));
    this.view.refreshShadows();
    this.setScreen(this.wardrobeFrom);
  }

  /** Leaves the stall for a walk. The day stands still, so no customer waits in vain. */
  async takeBreak() {
    if (this.screen !== 'playing' || this.away || !this.#hasBreaks) return;
    if (!this.#open) {
      // The day waits while the town comes.
      this.away = true;
      this.cooking.setMixing(false);
      if (await this.#arrive('playing')) this.#startWalk();
      else this.#endOuting();
      return;
    }
    // The town could not be loaded before. Perhaps the connection is back.
    if (!this.district?.root.parent) {
      if (!this.districtLoading) this.#openDistrict();
      return;
    }
    this.cooking.setMixing(false);
    this.#startWalk();
  }

  /** Brings the town around the stall. Returns false when it could not be loaded, or the player is no longer on this `screen`. */
  async #arrive(screen) {
    this.#showCity();
    await this.districtLoading?.catch(() => {});
    // The people of the district move in a moment after it has loaded.
    while (this.districtLoading && !this.district?.root.parent && this.screen === screen) await nextFrame();
    return this.screen === screen && Boolean(this.district?.root.parent);
  }

  /** After work: an evening in town. */
  async goOut() {
    if (this.screen !== 'summary' || this.outing || !openScene(this.business.city)) return;
    this.outing = true;
    if (await this.#arrive('summary')) this.#startWalk();
    else this.#endOuting();
  }

  #startWalk() {
    const { district, home } = this;
    home.city = district.name;
    this.#showHome();
    this.goal = this.outing && home.door && district.city ? district.home : district.spots[0];
    this.walked = 0;
    this.view.setFree(true);
    this.explorer.start(this.audio.settings.ride);
    this.setScreen('walking');
    // No road leads to Namche: everybody walks there.
    this.ui.walk.onFoot = this.explorer.onFoot = Boolean(district.onFoot);
    this.ui.walk.choose(!district.onFoot, this.audio.settings.ride);
    if (this.outing && district.city && !home.door) this.ui.showToast(t('home.none'), 5000);
  }

  // ---------- The map, food and home ----------

  /** Everything that can be found on the map of the city. */
  get #places() {
    const { spots, landmarks, home, boats } = this.district;
    return [...(this.home.door ? [home] : []), ...landmarks, ...spots, ...boats];
  }

  #nameOf(place) {
    if (place.kind === 'home') return t('home.title');
    if (place.kind === 'boat') return t('boat.to', { place: t(`quarter.${place.id}`) });
    if (place.kind === 'sight') return t(`quarter.${place.id}`);
    return place.food ? t('food.at', { food: t(`food.${place.food}`), place: t(`quarter.${place.place}`) }) : t(`spot.${place.id}`);
  }

  openMap() {
    if (this.screen !== 'walking' || this.shopping) return;
    const { city } = this.district;
    // Without the city the arrow simply goes on to the next bench.
    if (!city) { const { spots } = this.district; this.goal = spots[(spots.indexOf(this.goal) + 1) % spots.length]; return; }
    this.ui.walk.talk(true);
    this.#drawMap();
  }

  #drawMap() {
    const { district, explorer: { mover } } = this, { toMap } = district, [x, y] = toMap(mover.x, mover.z), [ax, ay] = toMap(mover.x + Math.sin(mover.turn), mover.z + Math.cos(mover.turn));
    const places = this.#places.map((place) => ({
      target: place, name: this.#nameOf(place), kind: place.kind ?? place.food ?? 'bench', map: toMap(place.x, place.z), goal: place === this.goal,
      metres: Math.round(Math.hypot(place.x - mover.x, place.z - mover.z) / 10) * 10,
    })).sort((a, b) => a.metres - b.metres);
    this.ui.map.show({ title: t('map.title', { city: t(`city.${district.name}`) }), city: district.city.data, square: district.square, places, here: [x, y, Math.atan2(ax - x, ay - y)], home: this.home.door });
  }

  closeMap() {
    if (!this.ui.map.open) return;
    this.ui.map.close();
    this.ui.walk.talk(false);
  }

  goTo(target) {
    this.goal = target;
    this.closeMap();
  }

  /** The player lives here from now on, if there is a house. */
  settle(mx, my) {
    const door = this.district.city.doorNear(mx, my);
    if (!door) return this.ui.showToast(t('home.no_house'));
    this.home.move(...door);
    this.#showHome();
    this.goal = this.district.home;
    this.#saveProgress();
    this.audio.play('goal');
    this.ui.showToast(t('home.chosen'), 4000);
    this.#drawMap();
  }

  /** The golden sign above the own door. */
  #showHome() {
    const { district } = this, { door } = this.home;
    district.sign.visible = Boolean(door && district.city);
    if (!district.sign.visible) return;
    const { toScene } = district, [x, z] = toScene(door[0], door[1]), [ax, az] = toScene(door[0] + Math.sin(door[2]), door[1] + Math.cos(door[2]));
    Object.assign(district.home, { x, z, turn: Math.atan2(ax - x, az - z) });
    district.sign.position.set(x, district.ground.height(x, z), z);
    district.sign.rotation.y = district.home.turn;
  }

  #enterHome() {
    if (this.explorer.mode === 'ride' && !this.explorer.dismount()) return this.ui.showToast(t('walk.too_fast'));
    this.room ??= new HomeRoom();
    this.room.show(this.audio.settings);
    this.ui.home.show(this.outing);
    this.audio.play('door');
    this.setScreen('home');
  }

  /** In the evening until the next morning, on a break only for a moment. */
  sleep() {
    if (this.screen !== 'home' || this.room.asleep) return;
    this.room.sleep();
    this.ui.home.sleep();
    this.audio.play('happy');
  }

  #wakeUp() {
    this.room.hide();
    if (this.outing) {
      this.#endWalk();
      this.rest.relax('home', REST.guests);
      this.startDay();
      return this.ui.showToast(t('home.morning'), 4000);
    }
    this.setScreen('walking');
    const fresh = this.rest.relax('home');
    this.ui.showToast(fresh ? t('walk.rested', { count: this.rest.guests }) : t('walk.calm'), 3600);
    this.#saveProgress();
  }

  leaveRoom() {
    if (this.screen !== 'home' || this.room.asleep) return;
    this.room.hide();
    this.audio.play('door');
    this.setScreen('walking');
  }

  /** Pays and sits down at the counter. */
  #eat(spot) {
    const { price } = FOODS[spot.food];
    if (this.economy.money < price) {
      this.audio.play('wrong');
      return this.ui.showToast(t('food.poor'));
    }
    if (!this.explorer.sit(spot)) return this.ui.showToast(t('walk.too_fast'));
    this.economy.spend(price);
    this.audio.play('coins');
    this.relaxed = false;
    this.ui.walk.release();
    const meal = this.district.meals[spot.food];
    meal.position.set(spot.plate.x, this.district.ground.height(spot.x, spot.z) + meal.userData.height, spot.plate.z);
    meal.rotation.y = spot.turn + Math.PI;
    meal.visible = true;
    this.#saveProgress();
  }

  /** A boat to the other shore. The own vehicle waits at the landing. */
  #sail({ id, to, x, z }) {
    const { explorer, district } = this;
    if (explorer.mode === 'ride' && !explorer.dismount()) return this.ui.showToast(t('walk.too_fast'));
    if (this.economy.money < BOAT_PRICE) {
      this.audio.play('wrong');
      return this.ui.showToast(t('boat.poor'));
    }
    this.economy.spend(BOAT_PRICE);
    this.audio.play('coins');
    this.audio.play('pour');
    this.ui.walk.release();
    this.ui.walk.sail();
    const turn = Math.atan2(to[0] - x, to[1] - z);
    explorer.walker.place(...district.obstacles.free(...to, 0.34), turn);
    explorer.yaw = turn;
    this.ui.showToast(t('boat.there', { place: t(`quarter.${id}`) }), 3000);
    this.#saveProgress();
  }

  /** Gets on one of the own vehicles, or off with null. 'foot' leaves them at the stall. */
  ride(id) {
    if (this.screen !== 'walking') return;
    const { explorer } = this;
    if (id === null || id === 'foot') {
      if (explorer.mode === 'ride' && !explorer.dismount()) this.ui.showToast(t('walk.too_fast'));
      return;
    }
    explorer.mount(id);
    this.walked = 0;
    this.audio.play(RIDES[id].engine ? 'engine' : 'bell');
    if (id === this.audio.settings.ride) return;
    this.audio.apply({ ...this.audio.settings, ride: id });
    this.save.saveSettings(this.audio.settings);
  }

  /** What the large button offers at this place: a text and what happens. */
  get offer() {
    const { explorer } = this;
    if (explorer.mode === 'sit') return ['walk.stand', () => explorer.stand()];
    // Not right at the start, when one has only just left.
    if (explorer.nearStall && this.walked > 2) return [this.outing ? 'walk.home' : 'walk.enter', () => this.backToWork()];
    const spot = explorer.nearSpot;
    if (spot?.food) return ['food.order', () => this.#eat(spot), { food: t(`food.${spot.food}`), price: rupees(FOODS[spot.food].price) }];
    if (spot) return ['walk.sit', () => this.#relax(spot)];
    const { home } = this.district;
    if (this.district.sign.visible && Math.hypot(home.x - explorer.mover.x, home.z - explorer.mover.z) < 3) return [this.outing ? 'home.enter' : 'home.visit', () => this.#enterHome()];
    const boat = this.district.boats.find((each) => Math.hypot(each.x - explorer.mover.x, each.z - explorer.mover.z) < 2.6);
    if (boat) return ['boat.go', () => this.#sail(boat), { place: t(`quarter.${boat.id}`), price: rupees(BOAT_PRICE) }];
    const shop = explorer.nearShop(this.district.shops);
    if (shop) return ['market.talk', () => this.#enterShop(shop)];
    if (explorer.nearRide && !this.district.onFoot) return ['walk.get_on', () => this.ride(explorer.ride)];
    return null;
  }

  // ---------- At the market ----------

  /** The answer of the shopkeeper. */
  #talk(answer, fill = {}) {
    const { who } = this.keeper;
    const words = (key) => line(key, 'ne', (say) => ({ good: fill.good && say(`goods.${fill.good}`), price: fill.price }));
    const said = words(`market.${answer}`), { market, ui } = this;
    this.audio.play('bubble');
    this.keeperSpeaks = 2.6;
    ui.market.show({ keeper: who, goods: market.goods, asked: market.asked, price: market.price, haggled: market.haggled, owned: market.owned, money: this.economy.money, said });
  }

  #enterShop(shop) {
    const { who } = shop.keeper;
    this.shopping = shop;
    this.explorer.talk(shop);
    this.keeper = { who };
    this.market.enter(shop.kind);
    this.ui.walk.talk(true);
    this.#talk('welcome');
    this.audio.play('door');
  }

  askPrice(good) {
    const answer = this.market.ask(good);
    if (answer) this.#talk(answer, { good, price: this.market.price });
  }

  haggle() {
    const answer = this.market.haggle();
    if (answer) this.#talk(answer, { price: this.market.price });
  }

  buyGood() {
    const { answer, good } = this.market.buy() ?? {};
    if (!answer) return;
    this.#talk(answer);
    this.audio.play(answer === 'sold' ? 'coins' : 'wrong');
    if (answer !== 'sold') return;
    if (good.use === 'eat') this.rest.snack();
    if (good.use === 'wear') {
      this.changeSettings({ extra: good.id });
      this.explorer.dress(createOwner(this.audio.settings));
    }
    if (this.shelf.show(this.market.owned, this.#open)) this.view.refreshShadows();
    this.ui.showToast(t({ eat: 'market.eaten', wear: 'market.worn', keep: 'market.kept' }[good.use]), 3200);
    this.#saveProgress();
  }

  leaveShop() {
    if (!this.shopping) return;
    this.shopping = null;
    this.market.leave();
    this.ui.market.close();
    this.ui.walk.talk(false);
    this.explorer.talk(null);
  }

  act() {
    if (this.screen === 'walking' && !this.ui.walk.choosing && !this.shopping && !this.ui.map.open) this.offer?.[1]();
  }

  #relax(spot) {
    if (!this.explorer.sit(spot)) return;
    this.relaxed = false;
    this.ui.walk.release();
    this.audio.play('plate');
  }

  backToWork() {
    if (this.screen !== 'walking') return;
    const { outing } = this;
    this.#endWalk();
    if (!outing) return this.setScreen('playing');
    this.#saveProgress();
    this.#showSummary();
  }

  #endOuting() {
    if (!this.outing && !this.away) return;
    this.outing = this.away = false;
    this.#showCity();
  }

  #endWalk() {
    this.#endOuting();
    if (!this.view.free) return;
    this.leaveShop();
    this.closeMap();
    this.ui.walk.choose(false);
    this.explorer.stop();
    this.view.setFree(false);
    this.view.effects.floor = 0;
    this.view.refreshShadows();
  }

  pause() {
    if (!['playing', 'walking'].includes(this.screen)) return;
    this.pausedFrom = this.screen;
    this.ui.walk.release();
    this.cooking.setMixing(false);
    this.setScreen('paused');
  }

  resume() {
    if (this.screen === 'paused') this.setScreen(this.pausedFrom);
  }

  setScreen(name) {
    this.screen = name;
    const active = name === 'playing' || name === 'walking';
    this.audio.setPlaying(active);
    this.screenLock.set(active);
    this.hover(null);
    this.view.setMenu(name === 'menu');
    this.ui.showScreen(name);
  }

  // ---------- Player actions ----------

  primaryAction() {
    if (this.screen !== 'playing') return;
    const { cooking } = this;
    switch (cooking.stage) {
      case Stage.MIXING: cooking.setMixing(true); break;
      case Stage.FOLDING: cooking.fold(); break;
      case Stage.LOADING: cooking.startSteaming(); break;
      case Stage.STEAMING: cooking.takeOut(); break;
      case Stage.PLATING: cooking.plate(); break;
      case Stage.FINISHING: cooking.serve(); break;
    }
  }

  isUsable(id) {
    if (this.screen !== 'playing' || id === null) return false;
    const { stage, acharAdded } = this.cooking;
    if (id === 'board') return true;
    if (stage === Stage.INGREDIENTS) return id.startsWith('ingredient:');
    if (id.startsWith('sauce:')) return stage === Stage.FINISHING && !acharAdded && this.business.sauces.includes(id.split(':')[1]);
    return TARGETS[stage]?.includes(id) ?? false;
  }

  useObject(id) {
    if (!this.isUsable(id)) return;
    if (id === 'board') return this.openBoard();
    if (id.startsWith('ingredient:')) this.cooking.selectIngredient(id.split(':')[1]);
    else if (id.startsWith('sauce:')) this.cooking.addAchar(id.split(':')[1]);
    else this.primaryAction();
  }

  hover(id) {
    this.stall.hovered = this.isUsable(id) ? id : null;
    this.view.renderer.domElement.style.cursor = this.stall.hovered ? 'pointer' : 'default';
  }

  /** Returns true when the key was used, so the browser does not also react to it. */
  keyDown(event) {
    if (event.key === 'Escape') {
      if (event.repeat || this.ui.closeDialog()) return true;
      if (this.screen === 'walking' && this.ui.walk.choosing) return this.ui.walk.choose(false), true;
      if (this.ui.map.open) return this.closeMap(), true;
      if (this.screen === 'home') return this.leaveRoom(), true;
      if (this.screen === 'walking' && this.shopping) return this.leaveShop(), true;
      if (this.screen === 'shop') this.closeShop();
      else if (this.screen === 'board') this.setScreen('playing');
      else if (this.screen === 'wardrobe') this.closeWardrobe();
      else if (this.screen === 'playing' || this.screen === 'walking') this.pause();
      else if (this.screen === 'paused') this.resume();
      else return false;
      return true;
    }
    if (this.screen === 'walking') {
      const { walk } = this.ui;
      if (walk.choosing) {
        const choice = walk.choices[Number(event.key) - 1];
        if (choice && !event.repeat) choice.click();
        return Boolean(choice);
      }
      if (event.code === 'KeyM') return event.repeat || (this.ui.map.open ? this.closeMap() : this.openMap()), true;
      if (this.ui.map.open) return false;
      if (event.code === 'KeyB') return event.repeat || this.backToWork(), true;
      if (event.code === 'KeyE') return event.repeat || this.act(), true;
      if (event.code === 'KeyR') return event.repeat || this.district.onFoot || walk.rideButton.click(), true;
      return this.ui.walk.key(event.code, true);
    }
    if (this.screen !== 'playing') return false;
    if (event.code === 'KeyB' && !event.repeat && this.#hasBreaks) return this.takeBreak(), true;
    // The number keys mean ingredients, then drinks and sides, or sauces once the momos are on the plate.
    const sauce = this.cooking.stage === Stage.FINISHING ? SAUCES[Number(event.key) - 1]?.id : null;
    if (sauce && this.business.sauces.includes(sauce) && !event.repeat) return this.cooking.addAchar(sauce), true;
    const extra = this.cooking.canAddExtra ? EXTRAS[Number(event.key) - 1]?.id : null;
    if (extra && this.business.extras.includes(extra) && !event.repeat) return this.cooking.addExtra(extra), true;
    const tone = REPLIES.tones.find(({ key }) => key === event.key.toLowerCase());
    if (tone && !event.repeat) return this.customers.reply(tone.id), true;
    const ingredient = INGREDIENTS.find(({ key }) => key === event.key);
    if (ingredient && !event.repeat) return this.cooking.selectIngredient(ingredient.id), true;
    // With several sauces the player has to choose, so A works only while there is one.
    if (event.key.toLowerCase() === 'a' && this.business.sauces.length === 1) return this.cooking.addAchar(), true;
    if (this.#isMainKey(event)) {
      if (!event.repeat) this.primaryAction();
      return true;
    }
    return false;
  }

  keyUp(event) {
    if (this.screen === 'walking') return this.ui.walk.key(event.code, false);
    if (!this.#isMainKey(event)) return false;
    this.cooking.setMixing(false);
    return this.screen === 'playing';
  }

  /** Space and Enter do the main action, unless another button has the keyboard focus. */
  #isMainKey(event) {
    if (event.key !== ' ' && event.key !== 'Enter') return false;
    const focused = event.target.closest?.('button');
    return !focused || focused === this.ui.primary;
  }

  // ---------- Every frame ----------

  frame(delta) {
    if (this.screen === 'home') {
      this.room.render(this.view.renderer, delta * Math.max(1, this.speed), this.view.size, this.view.scene.environment);
      if (this.room.rested) this.#wakeUp();
      return;
    }
    if (this.screen === 'wardrobe') return this.mirror.render(this.view.renderer, delta, this.view.size, this.ui.wardrobe.covered(), this.view.scene.environment);
    // Pausing freezes every timer and animation, because they all use this value.
    const step = ['paused', 'shop', 'board', 'wardrobe'].includes(this.screen) || (this.away && this.screen === 'playing') ? 0 : delta * this.speed;
    if (this.screen === 'playing') {
      this.helpers.update(step, this.cooking, { cook: this.business.owns('cook'), waiter: this.business.owns('waiter') });
      this.cooking.update(step);
      this.customers.update(step);
      this.#updateDay(step);
      this.#streetSounds(step);
      this.#cookingSounds(step);
      if (!this.customers.current?.topic) this.ui.showReplies(null);
      if (this.goalTime > 0 && (this.goalTime -= step) <= 0) this.ui.showGoalCard(false);
      this.speechTime -= step;
      if (this.speechTime <= 0) this.#say(null);
      this.receiptTime = (this.receiptTime ?? 0) - step;
      if (this.receiptTime <= 0) this.ui.hideReceipt();
    }
    if (this.screen === 'walking') this.#walk(step);
    else if (this.district?.root.parent && !this.view.free) this.#showCityAround(0, 0);
    if (this.introTime !== null) this.#playIntro();
    this.stall.arrowTarget = this.#guideTarget();
    this.stall.update(step, this.cooking, this.streetLife.wind);
    this.customerView.update(step, this.customers);
    this.streetLife.update(step, this.view.camera);
    this.extras.update(step, this.screen === 'playing' ? this.helpers.busy : null);
    this.atmosphere.update(step, this.clock);
    this.ui.showClock(this.clock.day, this.clock.text, this.#news());
    this.ui.updateProgress(this.cooking);
    this.ui.updatePatience(this.customers);
    this.#updateSpeech();
    this.#updateLabel();
    this.view.render(delta, step > 0 && (this.view.free || this.stall.isMoving || this.customerView.moving || this.extras.isMoving));
    this.readout?.frame();
  }

  #walk(step) {
    const { explorer, view, ui, outing } = this, people = this.streetLife.walking.items;
    explorer.update(step, ui.walk.wish, people);
    const { mover } = explorer, { x, z } = mover;
    this.keeperSpeaks = Math.max(0, (this.keeperSpeaks ?? 0) - step);
    this.district.keepers.update(step, explorer.mode === 'sit' ? explorer.spot : mover, this.shopping, this.keeperSpeaks > 0);
    this.district.wildlife?.update(step, x, z);
    const floor = this.district.ground.height(x, z);
    view.effects.floor = floor;
    view.shineOn(x, z, floor);
    this.#showCityAround(x, z);
    // The lamp of the stall goes along, so that nobody is in the dark in the evening.
    const lit = explorer.mode === 'sit' ? explorer.spot : mover;
    view.lights.lamp.position.set(lit.x + Math.sin(lit.turn) * 1.9, floor + 2.3, lit.z + Math.cos(lit.turn) * 1.9);
    this.#streetSounds(step);
    const far = ({ at, reach }) => Math.hypot(at[0] - x, at[1] - z) - reach;
    const sight = this.district.sights.filter((each) => far(each) < 0).sort((a, b) => far(a) - far(b))[0];
    if (Math.abs(mover.speed) > 1) this.walked += step;
    // A bell for people in the way.
    if (mover.careful && !this.wasCareful) this.audio.play('bell');
    this.wasCareful = mover.careful;
    if (explorer.rested && !this.relaxed) this.#refreshed(explorer.spot);
    const { sign, city, meals } = this.district;
    sign.children[0].position.y = 3.3 + Math.sin(explorer.time * 1.8) * 0.12;
    if (explorer.mode !== 'sit') for (const meal of Object.values(meals)) meal.visible = false;
    // Chewing can be heard.
    if (explorer.mode === 'sit' && explorer.spot.food && Math.floor(explorer.sitting / 1.7) !== this.bites) this.audio.play((this.bites = Math.floor(explorer.sitting / 1.7)) % 2 ? 'eat' : 'plate');
    const { goal } = this, wide = Math.atan2(goal.x - x, goal.z - z);
    ui.walk.show({
      mode: explorer.mode, evening: outing, moved: this.walked, place: sight?.name ?? city?.nearestWay(x, z)?.name, action: this.#offerText(),
      goal: { name: this.#nameOf(goal), metres: Math.round(Math.hypot(goal.x - x, goal.z - z) / 5) * 5, direction: explorer.yaw - wide },
    });
  }

  /** The blocks of the city come and go with the player, and the hills on the horizon stay on the horizon. */
  #showCityAround(x, z, most = 1) {
    const { city, hills } = this.district;
    hills.position.set(x, this.district.onFoot ? this.district.ground.height(x, z) : 0, z);
    // The stall has many small parts. Far away in the haze nobody sees them.
    this.stall.root.visible = Math.hypot(x, z) < 150;
    this.district.life.follow?.(x, z, this.view.free ? this.explorer.yaw : 0);
    city?.update(x, z, most);
  }

  #offerText() {
    const { offer } = this;
    return offer && (this.phone ? t(offer[0], offer[2]) : t('walk.key', { action: t(offer[0], offer[2]) }));
  }

  #refreshed({ id, food }) {
    this.relaxed = true;
    const fresh = this.rest.relax(id, FOODS[food]?.guests);
    if (food) this.district.meals[food].visible = false;
    this.ui.showToast(fresh ? t('walk.rested', { count: this.rest.guests }) : t('walk.calm'), 3600);
    this.audio.play(fresh ? 'goal' : 'happy');
    if (!fresh) return;
    this.#saveProgress();
    // The arrow goes on to a place that is still new today.
    const next = this.district.spots.find((spot) => !spot.food && !this.rest.visited.has(spot.id));
    if (this.outing && this.home.door && this.district.city) this.goal = this.district.home;
    else if (next && !food) this.goal = next;
  }

  /** On the square, vehicles can also be far away in front. Then only their distance counts. */
  #streetSounds(step) {
    let { items } = this.streetLife.traffic, music;
    if (this.#open && this.district) {
      const { x, z } = this.view.free ? this.explorer.mover : { x: 0, z: 0 };
      items = items.map((item) => ({ ...item, x: Math.hypot(item.x - x, item.z - z) * (item.x < x ? -1 : 1), z: 0 }));
      const turn = this.view.free ? this.explorer.yaw : Math.PI, { toMap } = this.district, here = toMap(x, z), right = toMap(x - Math.cos(turn), z + Math.sin(turn));
      if (this.district.name === 'kathmandu') music = musicAt(...here, [right[0] - here[0], right[1] - here[1]]);
      // The own engine is always close.
      const own = this.view.free && this.explorer.mode === 'ride' && RIDES[this.explorer.ride];
      if (own) items.push({ id: `own ${this.explorer.ride}`, variant: { engine: own.engine, speed: own.top, quiet: 0.5 }, x: 0, z: 0, direction: 1, speed: Math.abs(this.explorer.rider.speed) });
    }
    this.audio.update(step, items, this.clock, music);
    if (this.screen !== 'walking' || this.explorer.mode !== 'walk') return;
    const foot = Math.floor(this.explorer.stride / Math.PI);
    if (foot !== this.foot) this.audio.play('step', foot % 2);
    this.foot = foot;
  }

  /** The most important thing about this moment, for the line under the clock. */
  #news() {
    const { closed, rush, festival, raining } = this.clock;
    return closed ? 'closing' : rush ? 'rush' : festival ?? (raining ? 'rain' : null);
  }

  #cookingSounds(step) {
    const sizzling = this.cooking.stage === Stage.STEAMING && this.cooking.recipe.method === 'fry';
    this.sizzle = sizzling ? (this.sizzle ?? 0) - step : 0;
    if (sizzling && this.sizzle <= 0) {
      this.audio.play('fry');
      this.sizzle = 0.45;
    }
    this.mixSound = this.cooking.mixing ? (this.mixSound ?? 0) - step : 0;
    if (this.cooking.mixing && this.mixSound <= 0) {
      this.audio.play('mix');
      this.mixSound = 0.2;
    }
    const boiling = this.cooking.stage === Stage.STEAMING && !sizzling;
    this.boil = boiling ? (this.boil ?? 0) - step : 0;
    if (boiling && this.boil <= 0) {
      // The hotter the water, the livelier it bubbles.
      const heat = Math.max(0, Math.min(1, (this.cooking.temperature - 20) / 80));
      this.audio.play('boil', heat);
      this.boil = 0.7 - heat * 0.4;
    }
    const perfect = this.cooking.stage === Stage.STEAMING && this.cooking.currentQuality === 'perfect';
    if (perfect && !this.wasPerfect) this.audio.play('ready');
    this.wasPerfect = perfect;
  }

  #updateSpeech() {
    if (!this.speaker || this.screen === 'walking') return;
    const point = this.customerView.speechAnchor(this.speaker, this.speechPoint).project(this.view.camera);
    const { width, height } = this.view.size;
    this.ui.moveSpeech(((point.x + 1) / 2) * width, ((1 - point.y) / 2) * height, this.speaker.seat !== null);
  }

  #guideTarget() {
    if (this.screen !== 'playing') return null;
    const { stage, recipe, selected, acharAdded, currentQuality } = this.cooking;
    if (stage === Stage.INGREDIENTS) {
      const next = Object.keys(recipe.ingredients).find((id) => !selected.has(id));
      return `ingredient:${next}`;
    }
    if (stage === Stage.STEAMING && currentQuality === 'undercooked') return null;
    if (stage === Stage.FINISHING && !acharAdded) return `sauce:${this.cooking.wantedSauce}`;
    return TARGETS[stage]?.[0] ?? null;
  }

  #updateLabel() {
    const id = this.stall.hovered;
    if (!id) return this.ui.setLabel(null);
    const point = this.stall.anchor(id, this.labelPoint).project(this.view.camera);
    const { width, height } = this.view.size;
    const text = id.includes(':') ? t(id.replace(':', '.')) : t(id === 'steamer' && this.stall.frying ? 'object.pan' : `object.${id}`);
    this.ui.setLabel(text, ((point.x + 1) / 2) * width, ((1 - point.y) / 2) * height);
  }
}
