
export const translations={en:{
 updates:"Updates",myStatus:"My status",recentUpdates:"Recent updates",viewedUpdates:"Viewed updates",
 createStatus:"Create status",statusPrivacy:"Status privacy",post:"Post",gallery:"Gallery",camera:"Camera",video:"Video",
}};
export type TranslationKey=keyof typeof translations.en;
export const t=(key:TranslationKey)=>translations.en[key];
