import { ROOM_ID_PREFIX } from '../constants';

export const generateRandomRoomId = () => {
  return ROOM_ID_PREFIX + Math.floor(Math.random() * 10000);
};
