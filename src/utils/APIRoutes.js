// export const host = "http://localhost:5000";
// require('dotenv').config();
export const host = process.env.REACT_APP_HOST;
// export const host = ;
export const loginRoute = `${host}/api/auth/login`;
export const registerRoute = `${host}/api/auth/register`;
export const logoutRoute = `${host}/api/auth/logout`;
export const allUsersRoute = `${host}/api/auth/allusers`;
export const sendMessageRoute = `${host}/api/messages/addmsg`;
export const recieveMessageRoute = `${host}/api/messages/getmsg`;
// export const recieveLastMessageRoute = `${host}/api/messages/getlastmsg`;
export const setAvatarRoute = `${host}/api/auth/setavatar`;
export const ChangeNameRoute = `${host}/api/auth/ChangeNameRoute`;

