export const API_KEY = "AIzaSyAdjTjEO5tbREL_XecxVY15c6DLiYv0C2g";


 export const value_converter = (value) => {
  if(value>=1000000){
    return Math.floor(value/1000000)+"M";
  }else if(value>=1000){
    return Math.floor(value/1000) + "K";
  }else{
    return value
  }
}