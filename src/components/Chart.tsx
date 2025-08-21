import React from 'react';
import { View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import { useTailwind } from 'tailwind-rn';

interface ChartProps {
  data: any;
  labels: string[];
}

const screenWidth = Dimensions.get('window').width;

const Chart: React.FC<ChartProps> = ({ data, labels }) => {
  const tailwind = useTailwind();

  return (
    <View style={tailwind('w-full p-4')}>    
      <LineChart
        data={{ labels, datasets: [{ data }] }}
        width={screenWidth - 16}
        height={220}
        chartConfig={{
          backgroundColor: '#e26a00',
          backgroundGradientFrom: '#fb8c00',
          backgroundGradientTo: '#ffa726',
          decimalPlaces: 2,
          color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
          style: {
            borderRadius: 16
          }
        }}
        style={tailwind('border rounded-lg')}
      />
    </View>
  );
};

export default Chart;
