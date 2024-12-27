import React from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { Link } from 'expo-router';


const IncidentsList = ({ userType }) => {
 // Mock data - replace with actual data fetching
 const incidents = [
   { id: 'uuid-1', client_id: 'client-1', case_manager_id: 'cm-1', situation_id: 'sit-1', status: 'open' },
   { id: 'uuid-2', client_id: 'client-2', case_manager_id: 'cm-2', situation_id: 'sit-2', status: 'closed' },
 ];


 return (
   <ScrollView className="flex-1 p-4">
     <Text className="text-2xl font-bold mb-4">
       {userType === 'client' ? 'My Cases' : 'Case Management'}
     </Text>
    
     <View className="space-y-4">
       {incidents.map((incident) => (
         <Link
           key={incident.id}
           href={{
             pathname: `/${userType}/incident/[id]`,
             params: { id: incident.id }
           }}
           asChild
         >
           <Pressable>
             <View className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
               <View className="flex-row justify-between items-center">
                 <View>
                   <Text className="text-lg font-semibold">Case #{incident.id.slice(0, 8)}</Text>
                   <Text className="text-gray-600">
                     Status: <Text className="font-medium">{incident.status}</Text>
                   </Text>
                 </View>
                 <Text className="text-blue-500">View Details →</Text>
               </View>
             </View>
           </Pressable>
         </Link>
       ))}
     </View>
   </ScrollView>
 );
};


export default IncidentsList;
