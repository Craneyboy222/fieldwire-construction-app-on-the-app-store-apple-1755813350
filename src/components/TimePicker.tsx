import React from 'react';
import { View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useTailwind } from 'tailwind-rn';

interface TimePickerProps {
  time: Date;
  onChange: (event: any, time?: Date) => void;
}

const TimePicker: React.FC<TimePickerProps> = ({ time, onChange }) => {
  const tailwind = useTailwind();

  return (
    <View style={tailwind('w-full p-4')}>    
      <DateTimePicker
        value={time}
        mode="time"
        display="default"
        onChange={onChange}
        style={tailwind('w-full')}
      />
    </View>
  );
};

export default TimePicker;
