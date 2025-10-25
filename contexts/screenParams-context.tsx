import { createContext, ReactNode, useContext, useState } from "react";
type RouteParams = {
        screenName:string;
        id:number;
    }|undefined;
export type RouteContext = {
    routeName:string;
    params:RouteParams
};

const ScreenParamContext=createContext<{
    routes:RouteContext[]
    addRoutes:(routeName:string,params?:RouteParams)=>void
    removeRoutes:(routeName:string)=>void
}>({
    routes:[],
    addRoutes:(routeName:string,params?:RouteParams)=>{},
    removeRoutes:(routeName:string)=>{}
})

export const ScreenParamsProvider=({children}:{children:ReactNode})=>{

    const [routes,setRoutes]=useState<RouteContext[]>([]);

    const addRoutes=(routeName:string,params?:RouteParams)=>{
        let routeList=routes.map((route)=>route.routeName);
        if(routeList.includes(routeName))
            return;

        setRoutes((prev) => {
            prev.push({routeName:routeName,params:params});
            // console.log("stepper context routes array + ->",prev);
            return prev
        });
    }

    const removeRoutes=(routeName:string)=>{
        let routeList=routes.map((route)=>route.routeName);

        setRoutes((prev)=>{
            let i=routeList.indexOf(routeName);
            prev=prev.slice(0,i);
            // console.log("stepper context routes array - ->",prev);
            return prev;//.slice(0,i)
        });
    }

    return (
        <ScreenParamContext.Provider value={{routes,addRoutes,removeRoutes}}>
            {children}
        </ScreenParamContext.Provider>
    )
}

export const useScreenParams=()=>useContext(ScreenParamContext);

// export function resolveItemList<T extends {id:number,name:string}>(routeListIndex:number,routes:RouteContext[],itemList:T[]):T[]{
//     console.log('resolveItemList index->', routeListIndex);
//     console.log('resolveItemList routes->',routes);
//     console.log('resolveItemList itemList->',itemList);
    
//     if(routeListIndex===routes.length)
//         return itemList;

//     let itemListValues=Object.values<T[]|string|number|string[]>(itemList.find((item,index)=>item.id===routes[routeListIndex].params?.id)!);
    
//     let returnable=itemListValues.find((value)=>typeof value === "object" && typeof value[0] === "object" && typeof value[0].id === "number");

//     return resolveItemList(++routeListIndex,routes,returnable as T[])
// }