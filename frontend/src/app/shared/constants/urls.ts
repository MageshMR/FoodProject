export const BASE_URL='http://localhost:5000'

export const FOOD_URL=BASE_URL+'/api/foods'
export const FOOD_TAGS_URL=FOOD_URL+'/tags'
export const FOOD_BY_SEARCH_TAG_URL=FOOD_URL+'/tag/'
export const FOOD_BY_SEARCH_URL=FOOD_URL+'/search/'
export const FOOD_BY_ID_URL=FOOD_URL+'/'



export const USER_LOGIN_URL=BASE_URL+'/api/users/login'
export const USER_REGISTER_URL=BASE_URL+'/api/users/register'


export const ORDERS_URL=BASE_URL+'/api/orders'
export const ORDERS_CREATE_URL=ORDERS_URL+'/create'
export const ORDERS_NEW_ORDER_URL=ORDERS_URL+'/newOrderForCurrentUser'
export const ORDERS_PAYMENT_URL=ORDERS_URL+'/pay'