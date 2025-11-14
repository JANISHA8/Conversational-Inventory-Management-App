import React from 'react';
import { View, Dimensions } from 'react-native';
import { LineChart, BarChart } from 'react-native-chart-kit';
import { colors } from '../theme/colors';

const screenWidth = Dimensions.get('window').width;

const lineData = {
  labels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
  datasets: [
    {
      data: [20, 45, 28, 80, 99, 43, 60],
      color: (opacity = 1) => `rgba(255, 111, 0, ${opacity})`, // primary
      strokeWidth: 2,
    },
  ],
};

const barData = {
  labels: ['Grocery', 'Snacks', 'Beverages', 'Personal'],
  datasets: [
    {
      data: [80, 60, 70, 40],
    },
  ],
};

const chartConfig = {
  backgroundColor: colors.surface,
  backgroundGradientFrom: colors.surface,
  backgroundGradientTo: colors.surface,
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(51, 51, 51, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(102, 102, 102, ${opacity})`,
  style: {
    borderRadius: 16,
  },
  propsForDots: {
    r: '6',
    strokeWidth: '2',
    stroke: colors.primary,
  },
};

interface Props {
  type: 'line' | 'bar';
}

export const ReportChart: React.FC<Props> = ({ type }) => {
  if (type === 'line') {
    return (
      <LineChart
        data={lineData}
        width={screenWidth - 32} // container padding
        height={220}
        chartConfig={chartConfig}
        bezier
        style={{
          marginVertical: 8,
          borderRadius: 16,
        }}
      />
    );
  }

  return (
    <BarChart
      data={barData}
      width={screenWidth - 32}
      height={220}
      chartConfig={{...chartConfig, barPercentage: 0.7}}
      fromZero
      showValuesOnTopOfBars
      style={{
        marginVertical: 8,
        borderRadius: 16,
      }}
    />
  );
};