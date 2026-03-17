import initialState from "./initialState";

function reducerfn(state=initialState, action){
    switch (action.type) {
        case "add-cart":
   
        let modifiedArray= state.addedProducts.filter((prod)=>{
 return prod.prod_name != action.payload.prod_name})
            return{ ...state,
                addedProducts:[...modifiedArray,{
                    ...action.payload
                }]
            }
         case "remove-cart":
  
        default: return state
            
    }

}
export default reducerfn