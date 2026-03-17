<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
  <v-container fluid class="py-0 px-1" v-resize="onResize">
    <v-card>
      <v-row dense align="stretch" justify="space-between">
        <v-col v-show="showLeft" :cols="leftCols">
          <v-card outlined :height="masterContainerHeight">
            <div class="d-flex flex-column justify-center">
              <v-container fluid class="">
                <v-row dense align="center" justify="space-between">
                  <v-col lg="5" cols="12">
                    <!-- <BaseSelect
                      :label="$t('categories')"
                      v-model="selected_category"
                      :lstData="category_list"
                      item-text="NAME"
                      item-value="CODE"
                    /> -->
                  </v-col>
                  <v-col lg="5" cols="12"> </v-col>

                  <v-col lg="2" cols="12">
                    <div class="d-flex align-center justify-end"></div>
                  </v-col>
                </v-row>
              </v-container>
            </div>
            <BaseGridView
              ref="grdAbc"
              :header="grdHeader2"
              sel_procedure="CW_SEL_CS80201_3_NOCACHE"
              :multiselect="true"
              :headertype="1"
              :filter_paras="[
                this.modelSearch.P_TCO_COMPANY_PK,
                this.modelSearch.P_TCO_BUSPLACE_PK,
                this.modelSearch.P_CONSIGNOR_PK,
                this.modelSearch.P_RO_DATE_FROM,
                this.modelSearch.P_RO_DATE_TO,
              ]"
              :height="gridHeight"
            />
          </v-card>
        </v-col>

        <v-col :cols="rightCols">
          <v-card outlined :height="masterContainerHeight">
            <v-row dense align="stretch" justify="space-between">
              <v-container fluid>
                <div class="d-flex flex-column justify-center">
                  <v-container fluid class="">
                    <v-row dense align="center" justify="space-between">
                      <v-col lg="1" cols="12">
                        <v-btn
                          icon
                          tile
                          :color="currentTheme"
                          @click="toggleLeft"
                        >
                          <v-icon v-if="showLeft">mdi-skip-previous</v-icon>
                          <v-icon v-if="!showLeft">mdi-skip-next</v-icon>
                        </v-btn>
                      </v-col>

                      <v-col lg="2" cols="12">
                        <v-select
                          v-model="modelSearch.P_TCO_COMPANY_PK"
                          :label="$t('company')"
                          :items="dataList.lstCompany1"
                          item-value="PK"
                          item-text="TEXT"
                          @change="onChangeField('lstCompany1')"
                          dense
                          hide-details
                        />
                      </v-col>
                      <v-col lg="2" cols="12">
                        <BaseDatePicker
                          outlined
                          default
                          :label="$t('date_from')"
                          v-model="modelSearch.P_RO_DATE_FROM"
                        />
                      </v-col>
                      <v-col lg="2" cols="12">
                        <BaseDatePicker
                          outlined
                          default
                          :label="$t('date_to')"
                          v-model="modelSearch.P_RO_DATE_TO"
                        />
                      </v-col>
                      <v-col lg="2" cols="12">
                        <v-select
                          v-model="modelSearch.P_TCO_BUSPLACE_PK"
                          :label="$t('biz_center')"
                          :items="dataList.lstBizCenter1"
                          item-value="PK"
                          item-text="TEXT"
                          @change="onChangeField('lstBizCenter1')"
                          dense
                          hide-details
                        />
                      </v-col>
                      <v-col lg="2" cols="12">
                        <v-text-field
                          v-model="modelSearch.P_CONSIGNOR"
                          :label="$t('consignor')"
                          :readonly="_hasValue(modelSearch.P_CONSIGNOR_PK)"
                          dense
                          hide-details
                        >
                          <template v-slot:append>
                            <BaseButton
                              icon_type="reset"
                              onlyIcon
                              @onclick="onClearData('CUSTOMER01')"
                            />
                            <BaseButton
                              icon_type="find"
                              onlyIcon
                              @onclick="onPopup('CUSTOMER01')"
                            />
                          </template>
                        </v-text-field>
                      </v-col>
                      <v-col lg="1" cols="12">
                        <BaseButton
                          btn_type="icon"
                          icon_type="search"
                          :btn_text="$t('search')"
                          :disabled="false"
                          @onclick="setData"
                        />
                      </v-col>
                    </v-row>
                  </v-container>
                </div>
              </v-container>
            </v-row>
            <v-row dense align="stretch" justify="space-between">
              <v-container fluid class="">
                <line-chart
                  ref="abctest"
                  :data="data"
                  :titleDisplay="true"
                  @chartPointClick="onPointClick"
                    @chartResetZoom="resetZoom"
            @chartDisplayPoint="displayPoint"
                   
                ></line-chart>
              </v-container>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
    </v-card>
    <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
    <partner-item-dialog
      ref="refPartnerItemDialog"
      @callBackData="callBackPartnerItem"
    />
  </v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
import moment from "moment";
import LineChart from "@/components/control/LineChart.vue";
import DateControlPicker from "@/components/control/DateControl";
import DatePicker from "@/components/control/DatePicker";
import PartnerDialog from "@/components/dialog/CWPartnerDialog";
import PartnerItemDialog from "@/pages/CS/10/CS10040_POP01";
import "chartjs-adapter-date-fns";
import { vi } from "date-fns/locale";
export default {
  /*############### DEFAULT #######################*/
  layout: "default",
  middleware: "user",
  /*############### components ####################*/
  components: {
    "line-chart": LineChart,
    "date-picker": DatePicker,
    "date-control": DateControlPicker,
    PartnerDialog,
    PartnerItemDialog,
  },
  /*############### data ##########################*/
  data: () => ({
    selected_category: "",
    category_list: [],
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstStorage1: [],
      lstStockQtyOption: [
        { PK: "1", TEXT: ">0" },
        { PK: "0", TEXT: "=0" },
        { PK: "", TEXT: "All" },
      ],
      lstReportList: [],
    },
    modelSearch: {
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_TLG_IN_STORAGE_PK: "",
      P_LOCATION: "",
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_RO_NO: "",
      P_RESULT_NO: "",
      P_PALLET_NO: "",
      P_RO_DATE_FROM: "",
      P_RO_DATE_TO: "",
      P_ITEM: "",
      P_ITEM_PK: "",
      P_STOCK_QTY_OPT: "1",
      P_STOCK_DATE: "",
    },
    chartResult: [],
    commonSeriesSettings: {
      argumentField: "date_input",
      type: "line",
    },
    reset: "1",
    chartHeight: 450,
    valueAxisSettings: {
      label: {
        font: {
          color: "#000",
          size: 14,
        },
        format: {
          allowDecimals: true,
          precision: 100,
        },
      },
    },
    leftCols: 0,
    //rightCols: 12,
    showLeft: false,
    realData: [
      // {DAILY_DATE:'1/1/2022',QTY:15366,TOTAL_WEIGHT:374.76,PALLET_QTY:250},
      // {DAILY_DATE:'1/2/2022',QTY:11156,TOTAL_WEIGHT:224.88,PALLET_QTY:203},
      // {DAILY_DATE:'1/3/2022',QTY:13246,TOTAL_WEIGHT:274.66,PALLET_QTY:201},
      // {DAILY_DATE:'1/4/2022',QTY:9346,TOTAL_WEIGHT:164.88,PALLET_QTY:106},
      // {DAILY_DATE:'1/5/2022',QTY:10346,TOTAL_WEIGHT:171.98,PALLET_QTY:197},
      // {DAILY_DATE:'1/6/2022',QTY:10456,TOTAL_WEIGHT:174.24,PALLET_QTY:123},
      // {DAILY_DATE:'1/7/2022',QTY:6316,TOTAL_WEIGHT:115.22,PALLET_QTY:126},
      // {DAILY_DATE:'1/8/2022',QTY:7346,TOTAL_WEIGHT:124.88,PALLET_QTY:134},
      // {DAILY_DATE:'1/9/2022',QTY:9341,TOTAL_WEIGHT:144.82,PALLET_QTY:132},
    ],
    data: {},
     point: false,
    exportAllData: [],
  }),
  /*############### created #######################*/
  created() {
    this.SYS_SEL_LIST_COMPANY([this.user.PK]);
    // this.onDrawChart()
  },
  /*############### watch ######################*/
  watch: {
    // selected_category(){
    //   this.onDrawChart()
    // }
  },
  /*############### computed ######################*/
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    rightCols(){return 12-this.leftCols},
    gridHeight() {
      return this._calculateHeight(this.formContainerHeight, 40);
    },
    masterContainerHeight() {
      return this._calculateHeight(this.formContainerHeight, 70);
    },
    grdHeader2() {
      return [
        {
          field: "DAILY_DATE",
          width: 150,
          title: "date",
          type: "date",
          alignment: "center",
        },
        {
          field: "QTY",
          width: 80,
          title: "carton",
          type: "number",
          alignment: "right",
        },
        {
          field: "TOTAL_WEIGHT",
          width: 80,
          title: "tonne",
          type: "number",
          alignment: "right",
        },
        {
          field: "PALLET_QTY",
          width: 80,
          title: "pallet",
          type: "number",
          alignment: "right",
        },
      ];
    },
  },
  /*############### mounted #######################*/
  mounted() {
    //this.changedFromDate(new Date())
    // this.changedToDate(new Date())
  },

  /*############### methods #######################*/
  methods: {
        resetZoom(){
      this.onDrawChart()
    },
    async setData() {
      this.$refs.grdAbc.loadData();

      this.realData = await this._callProcedure("CW_SEL_CS80201_3_NOCACHE", [
        this.modelSearch.P_TCO_COMPANY_PK,
        this.modelSearch.P_TCO_BUSPLACE_PK,
        this.modelSearch.P_CONSIGNOR_PK,
        this.modelSearch.P_RO_DATE_FROM,
        this.modelSearch.P_RO_DATE_TO,
      ]);

      this.onDrawChart();
    },
    onChangeField(obj) {
      switch (obj) {
        case "lstCompany1":
          this.LG_SEL_WMS_BIZ([this.modelSearch.P_TCO_COMPANY_PK]);
          break;
        case "lstBizCenter1":
          this.LG_GET_STORAGE_COMM2([
            this.modelSearch.P_TCO_COMPANY_PK,
            this.modelSearch.P_TCO_BUSPLACE_PK,
          ]);
          break;
      }
    },
    async LG_GET_STORAGE_COMM2(_param) {
      const dso = {
        type: "list",
        selpro: "LG_GET_STORAGE_COMM2",
        para: _param,
      };
      this.dataList.lstStorage1 = await this._dsoCall(dso, "select", false);
      this.dataList.lstStorage1.unshift({ PK: "", TEXT: "All" });
      if (this.dataList.lstStorage1.length > 0) {
        this.modelSearch.P_TLG_IN_STORAGE_PK =
          this.dataList.lstStorage1[0]["PK"];
      }
      //this.$refs.grdDetail01.reRender();
    },
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.dataList.lstCompany1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstCompany1.length > 0) {
        this.modelSearch.P_TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];
      }

      const dso2 = {
        type: "list",
        selpro: "CW_SEL_CS80201_2_NOCACHE",
      };
      this.category_list = await this._dsoCall(dso2, "select", false);
      if (this.category_list.length > 0) {
        this.selected_category = this.category_list[0]["CODE"];
      }

      this.onChangeField("lstCompany1");
      //this.setData()
    },
    /*NOTE: */
    async LG_SEL_WMS_BIZ(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_WMS_BIZ",
        para: _param,
      };
      this.dataList.lstBizCenter1 = await this._dsoCall(dso, "select", false);

      if (this.dataList.lstBizCenter1.length > 0) {
        this.modelSearch.P_TCO_BUSPLACE_PK =
          this.dataList.lstBizCenter1[0]["PK"];
      }
      this.onChangeField("lstBizCenter1");
    },

    onClearData(obj) {
      switch (obj) {
        case "CUSTOMER01":
          this.modelSearch.P_CONSIGNOR = "";
          this.modelSearch.P_CONSIGNOR_PK = "";
          break;
        case "ITEM":
          this.modelSearch.P_ITEM = "";
          this.modelSearch.P_ITEM_PK = "";
          break;
      }
    },
    onPopup(obj) {
      this.objClick = obj;
      switch (obj) {
        case "CUSTOMER01":
          this.$refs.delitoDialog.dialogIsShow = true;
          break;
        case "ITEM":
          if (!this._hasValue(this.modelSearch.P_CONSIGNOR_PK)) {
            this.showNotification(
              "danger",
              this.$t("pls_choose_consignor_first"),
              ""
            );
            return;
          }
          this.$refs.refPartnerItemDialog.dataGrid1 = [];
          this.$refs.refPartnerItemDialog.dataGrid2 = [];
          this.$refs.refPartnerItemDialog.P_TCO_BUSPARTNER_PK =
            this.modelSearch.P_CONSIGNOR_PK;
          this.$refs.refPartnerItemDialog.dialogIsShow = true;
          break;
      }
    },
    callBackPartnerItem(objData) {
      if (objData) {
        let item_pk = "";
        let item_code = "";
        for (let i = objData.length - 1; i >= 0; i--) {
          item_pk += objData[i].TLG_IT_ITEM_PK + ",";
          item_code += objData[i].ITEM_CODE + ",";
        }
        this.modelSearch.P_ITEM_PK = item_pk;
        this.modelSearch.P_ITEM = item_code;
      }
    },
    callBackData(item) {
      if (item) {
        if (this.objClick == "CUSTOMER01") {
          this.modelSearch.P_CONSIGNOR_PK = item.PK;
          this.modelSearch.P_CONSIGNOR =
            item.PARTNER_ID + " - " + item.PARTNER_NAME;
        }
      }
    },
      toggleLeft() {
            if (this.showLeft == true) {
                this.showLeft = false;
                this.leftCols = 0;
            } else {
                this.showLeft = true;
                this.leftCols = 3;
            }
        },
    onPointClick(point) {},
 getDates(startDate, stopDate) {
    var dateArray = [];
    var currentDate = moment(startDate);
    var stopDate = moment(stopDate);
    while (currentDate <= stopDate) {
        dateArray.push( moment(currentDate).format('YYYYMMDD') )
        currentDate = moment(currentDate).add(1, 'days');
    }
    return dateArray;
},
getDate(x){
  const dateString = x;
const year = +dateString.substring(0, 4);
const month = +dateString.substring(4, 6);
const day = +dateString.substring(6, 8);

const date = new Date(year, month - 1, day);
return date;
},
   displayPoint() {
      this.point = !this.point;
      this.onDrawChart();
    },
    async onDrawChart() {
      // this.realData = await this._callProcedure("CW_SEL_CS80201_3_NOCACHE", [
      //   this.modelSearch.P_TCO_COMPANY_PK,
      //   this.modelSearch.P_TCO_BUSPLACE_PK,
      //   this.modelSearch.P_CONSIGNOR_PK,
      //   this.modelSearch.P_RO_DATE_FROM,
      //   this.modelSearch.P_RO_DATE_TO,
      // ]);
      let cateType = this.selected_category;

      let data = JSON.parse(JSON.stringify(this.realData));
      let labels = [];
      let carton = [];
      let tonne = [];
      let pallet = [];
      let dates= this.getDates(Math.max(...data.map(o => o.DAILY_DATE)).toString(),this.modelSearch.P_RO_DATE_TO)
      let lastData=data.find((x)=>x.DAILY_DATE==Math.max(...data.map(o => o.DAILY_DATE)).toString())
      dates.forEach(e => {
        lastData['DAILY_DATE']=e
        data.push(lastData)
      });
      data.forEach((e) => {
        //labels.push(moment(e.DAILY_DATE).format("DD-MM-YYYY"));
        let date=this.getDate(e.DAILY_DATE).getTime()
        labels.push(date);
        carton.push(e.QTY);
        tonne.push(e.TOTAL_WEIGHT);
        pallet.push(e.PALLET_QTY);
      });
      let hiddenYn = false;
      // switch (cateType) {
      //   case 'carton':
      //     hiddenYn=false
      //     break;
      //   case 'tonne':
      //     hiddenYn=true
      //     break;
      //     //   case 'pallet':
      //     // datas=pallet
      //     // break;
      //   default:
      //     break;
      // }
      let color_trans = "transparent";
      let datasets = [
        {
          label: "carton",
          data: carton,
          // hidden: hiddenYn,
          spanGaps: true,
          backgroundColor: "transparent",
          borderColor: "#9f3798",
          pointBackgroundColor:this.point ? "#9f3798" : color_trans,
          pointBorderColor: this.point ? "#9f3798" : color_trans,
          borderWidth: 2,
          pointHoverRadius: 3,
          pointHoverBackgroundColor: "#9f3798",
          yAxisID: "y1",
          pointRadius: 3
        },
        {
          label: "tonne",
          data: tonne,
          //hidden: !hiddenYn,
          spanGaps: true,
          backgroundColor: "transparent",
          borderColor: "red",
          pointBackgroundColor: this.point ? "red" : color_trans,
          pointBorderColor: this.point ? "red" : color_trans,
          borderWidth: 2,
          pointHoverRadius: 3,
          pointHoverBackgroundColor: "red",
          yAxisID: "y2",
          pointRadius: 3
        },
        {
          label: "pallet",
          data: pallet,
          backgroundColor: "#8baad8",
          borderColor: "#8baad8",
          pointBackgroundColor: this.point ? "#8baad8" : color_trans,
          pointBorderColor: this.point ? "#8baad8" : color_trans,
          borderWidth: 2,
          pointHoverRadius: 3,
          pointHoverBackgroundColor: "#8baad8",
          yAxisID: "y2",
          fill: true,
          pointRadius: 3
        },
      ];
      let finalObj = {};
      finalObj.labels = labels; //gán data cho trục X
      finalObj.datasets = datasets; //gán data cho chart để vẽ
      finalObj.labelsFunc = {
        label: function (tooltipItem, chart) {
          // let thirdData= chart.datasets.find(x => x.hidden==true)
          // let thirdDataLabel=thirdData.label
          // let thirdDataValue=thirdData.data[tooltipItem.index]
          // var datasetLabel =
          //   chart.datasets[tooltipItem.datasetIndex].label || "";
          // return datasetLabel!='pallet'?datasetLabel+" : "+parseInt(tooltipItem.value).toLocaleString()+' -- '+thirdDataLabel+" : "+thirdDataValue.toLocaleString():
          // datasetLabel+" : "+parseInt(tooltipItem.value).toLocaleString()
          //       ;
          var datasetLabel =
            chart.datasets[tooltipItem.datasetIndex].label || "";
          return (
            datasetLabel + " : " + parseInt(tooltipItem.value).toLocaleString()
          );
        },
      };

      let titleStr =
        "STOCK ON HAND FROM " +
        moment(this.modelSearch.P_RO_DATE_FROM).format("DD-MM-YYYY") +
        " TO " +
        moment(this.modelSearch.P_RO_DATE_TO).format("DD-MM-YYYY");

      finalObj.title = titleStr;
      finalObj.scales={
           x: {
            type: "time",
            time: {
              tooltipFormat: "dd-MM-yyyy HH:mm:ss",
              unit: 'month',
              unitStepSize: 1,
              displayFormats: {
                millisecond: "MM-YYYY",
                second: "dd-MM-yyyy HH:mm:ss",
                minute: "dd-MM-yyyy HH:mm",
                hour: "dd-MM-yyyy HH",
                day: "dd-MM-yyyy",
                week: "MM-YYYY",
                month: "MM-yyyy",
                quarter: "MM-YYYY",
                year: "yyyy",
              },
            },
             ticks: {
             autoSkip: false,
             maxRotation: 90,
             minRotation: 90
         },
             adapters: {
              date: {
                locale: vi,
              },
            },
          },
          y1:{
              title: {
              display: true,
             // text: "Value",
            },
            position: "left",
             type: "linear",
          scaleLabel: {
            display: true,
            labelString: "CARTON",
            beginAtZero: true,
          },
            //min: 0,
            //max: 100,
            ticks: {
               precision: 0,
              callback: function (value, index, values) {
               return value.toLocaleString();
             },
            },
             scaleLabel: {
          display: true
        },
          },
           y2:{
              title: {
              display: true,
             // text: "Value",
            },
            position: "right",
          type: "linear",
          scaleLabel: {
            display: true,
            labelString: "PALLET / TONNE",
            beginAtZero: true,
          },
            //min: 0,
            //max: 100,
            ticks: {
              precision: 0,
              callback: function (value, index, values) {
               return value.toLocaleString();
             },
            },
             scaleLabel: {
          display: true
        },
          }
        }
      // finalObj.xAxes =  [{
      //   type: 'time',
      //   autoSkip: false,
      //   time: {
      //     tooltipFormat:'DD/MM/YYYY',
      //       unit: 'month',
      //       unitStepSize: 1,
      //       displayFormats: {
      //      'millisecond': 'MM-YYYY',
      //      'second': 'MM-YYYY',
      //      'minute': 'MM-YYYY',
      //      'hour': 'MM-YYYY',
      //      'day': 'MM-YYYY',
      //      'week': 'MM-YYYY',
      //      'month': 'MM/YYYY',
      //      'quarter': 'MM-YYYY',
      //      'year': 'MM-YYYY',
      //   }
      //   },
      //   ticks: {
      //        autoSkip: false,
      //        maxRotation: 90,
      //        minRotation: 90
      //    },
      //   scaleLabel: {
      //     display: true
      //   },
      // }]
      // finalObj.yAxes = [
      //   {
      //     display: true,
      //     position: "left",
      //     type: "linear",
      //     scaleLabel: {
      //       display: true,
      //       labelString: "CARTON",
      //       beginAtZero: true,
      //     },
      //     id: "y",
      //     ticks: {
      //       precision: 0,
      //       callback: function (value, index, values) {
      //         return value.toLocaleString();
      //       },
      //     },
      //   },
      //   {
      //     display: true,
      //     position: "right",
      //     type: "linear",
      //     scaleLabel: {
      //       display: true,
      //       labelString: "PALLET / TONNE",
      //       beginAtZero: true,
      //     },
      //     id: "y2",
      //     ticks: {
      //       precision: 0,
      //       callback: function (value, index, values) {
      //         return value.toLocaleString();
      //       },
      //     },
      //   },
      // ];
      console.log(finalObj)
      this.data = { ...finalObj }; //bung lụa
    },
  },
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
<style >

</style>