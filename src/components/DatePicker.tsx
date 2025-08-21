import React from 'react';
import { View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useTailwind } from 'tailwind-rn';

interface DatePickerProps {
  date: Date;
  onChange: (event: any, date?: Date) => void;
  mode?: 'date' | 'time' | 'datetime';
}

const DatePicker: React.FC<DatePickerProps> = ({ date, onChange, mode = 'date' }) => {
  const tailwind = useTailwind();

  return (
    <View style={tailwind('w-full p-4')}>    
      <DateTimePicker
        value={date}
        mode={mode}
        display="default"
        onChange={onChange}
        style={tailwind('w-full')}
      />
    </View>
  );
};

export default DatePicker;
