
import React, { useMemo } from "react";
import { useRoute, useNavigation } from "@react-navigation/native";
import StatusViewer from "../components/StatusViewer";
import { useStatusStore } from "../state/statusStore";
export default function StatusViewerScreen(){
 const route=useRoute<any>(); const nav=useNavigation<any>(); const statuses=useStatusStore(s=>s.statuses);
 const items=useMemo(()=>route.params?.ids?.map((id:string)=>statuses.find(s=>s.id===id)).filter(Boolean)??[],[route.params?.ids,statuses]) as any;
 return <StatusViewer items={items} initialIndex={0} onClose={()=>nav.goBack()}/>;
}
