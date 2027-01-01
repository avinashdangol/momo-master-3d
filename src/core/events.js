/** Every event name in one place, so a typo cannot silently break a listener. */
export const GameEvent = Object.freeze({
  STAGE_CHANGED: 'STAGE_CHANGED',
  INGREDIENT_SELECTED: 'INGREDIENT_SELECTED',
  INGREDIENT_REJECTED: 'INGREDIENT_REJECTED',
  MOMO_FOLDED: 'MOMO_FOLDED',
  COOKING_STARTED: 'COOKING_STARTED',
  COOKING_FINISHED: 'COOKING_FINISHED',
  /** With the sauce id. */
  ACHAR_ADDED: 'ACHAR_ADDED',
  /** With the id of the drink or side dish. */
  EXTRA_ADDED: 'EXTRA_ADDED',
  EXTRA_REJECTED: 'EXTRA_REJECTED',
  ORDER_SERVED: 'ORDER_SERVED',
  MONEY_CHANGED: 'MONEY_CHANGED',
  CUSTOMER_STATE_CHANGED: 'CUSTOMER_STATE_CHANGED',
  ORDER_PLACED: 'ORDER_PLACED',
  ORDER_CANCELLED: 'ORDER_CANCELLED',
  /** The customer says something the player can answer. With the visit and the topic. */
  CUSTOMER_TALKED: 'CUSTOMER_TALKED',
  /** The player answered. With the visit, the tone, and whether the customer liked it. */
  CUSTOMER_ANSWERED: 'CUSTOMER_ANSWERED',
  CUSTOMER_PAID: 'CUSTOMER_PAID',
  /** A goal of the day. With the goal, and the new rank if it brought one. */
  GOAL_REACHED: 'GOAL_REACHED',
});
