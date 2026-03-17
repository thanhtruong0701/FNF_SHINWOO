<template>
  <div>
    <LineChartGenerator ref="lineChart" :id="`line-chart-id-${chartID}`" :chartOptions="chartOptions" :chartData="{...chartData}" :style="`height: ${height}px;`" />
  </div>
</template>

<script>
// import { Line as LineChartGenerator } from 'vue-chartjs'; // khi dev thì dùng cái này
import { Line as LineChartGenerator } from 'vue-chartjs/legacy'; // khi đưa lên production phải dùng cái này
import { Chart, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
Chart.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)
export default {
  name: "line-chart",

  components: { LineChartGenerator },

  props: {
    data: Object,
    options: Object,
    // stacked: Boolean,
    height: [Number, String],
    title: String
  },

  data: (vm) => ({
    defaultOptions: {
      responsive: true,
      maintainAspectRatio: false,
      layout: {
        padding: 1
      },
      plugins: {
        zoom: {
          limits: {
            x: { min: 0 },
            y: { min: 0 },
          },
          zoom: {
            wheel: {
              enabled: true,
            },
            pinch: {
              enabled: true,
            },
            mode: "xy",
          },
          pan: {
            enabled: true,
            mode: "xy",
          },
          title: {
            display: vm.title ? true : false,
            text: vm.title ? vm.title : ""
          }
        },
      }      
    }
  }),

  computed: {
    chartID() {
      return this._uniqueID();
    },
    chartData() {
      return this.data;
    },
    /* additionOptions() {
      var options = {};
      if (this.stacked) {
        options = {
          ...options,
          scales: {
            x: { stacked: true },
            y: { stacked: true },
          },
        };
      }
      return options;
    }, */
    chartOptions() {
      return {
        ...this.defaultOptions,
        ...this.options,
        // ...this.additionOptions,
      };
    },
  }

}
</script>

<style>

</style>