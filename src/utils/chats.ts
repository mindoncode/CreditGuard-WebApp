export const getChats = (data: any) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const todayChats: any = [];
  const yesterdayChats: any = [];
  const previousdayChats: any = [];

  const isSameDate = (d1: Date, d2: Date) => {
    return (
      d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate()
    );
  };

  const convertedData = data.map((item: any, index: string) => ({
    id: index + 1,
    title: item.chat_history[0].input,
    chatId: item['chat-id'],
  }));
  convertedData.forEach((item: any) => {
    const chatDateString = item.chatId.replace(
      /T(\d+)-(\d+)-(\d+)/,
      'T$1:$2:$3',
    );
    const chatDate = new Date(chatDateString);

    // Set the hours to 0 for the chatDate to compare only the date portion
    chatDate.setHours(0, 0, 0, 0);

    if (isSameDate(chatDate, today)) {
      todayChats.push(item);
    } else if (isSameDate(chatDate, yesterday)) {
      yesterdayChats.push(item);
    } else {
      previousdayChats.push(item);
    }
  });

  return {
    today: todayChats,
    yesterday: yesterdayChats,
    previous: previousdayChats,
  };
};

export default {};
