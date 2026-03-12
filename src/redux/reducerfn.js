import initialState from "./initialState";

function reducerfn(state=initialState, action){
    switch (action.type) {
        case "add-cart":
            return{ ...state,
                addedProducts:[...state.addedProducts,{
                    ...action.payload
                }]
            }
         case "remove-cart":
  
        default: return state
            
    }

}
export default reducerfn