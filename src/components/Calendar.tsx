import React from 'react';
import { View } from 'react-native';
import { Calendar as RNCalendar } from 'react-native-calendars';
import { useTailwind } from 'tailwind-rn';

interface CalendarProps {
  onDayPress: (day: any) => void;
}

const Calendar: React.FC<CalendarProps> = ({ onDayPress }) => {
  const tailwind = useTailwind();

  return (
    <View style={tailwind('w-full p-4')}>    
      <RNCalendar
        onDayPress={onDayPress}
        style={tailwind('border rounded-lg')}
        theme={{
          backgroundColor: '#ffffff',
          calendarBackground: '#ffffff',
          textSectionTitleColor: '#b6c1cd',
          selectedDayBackgroundColor: '#00adf5',
          selectedDayTextColor: '#ffffff',
          todayTextColor: '#00adf5',
          dayTextColor: '#2d4150',
          textDisabledColor: '#d9e1e8',
          arrowColor: 'orange',
          monthTextColor: 'blue',
          indicatorColor: 'blue',
          textDayFontWeight: '300',
          textMonthFontWeight: 'bold',
          textDayHeaderFontWeight: '300',
          textDayFontSize: 16,
          textMonthFontSize: 16,
          textDayHeaderFontSize: 16
        }}
      />
    </View>
  );
};

export default Calendar;
