<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
  <v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row dense class="pa-2">
      <v-col cols="2">
        <BaseSelect dense hide-details :label="$t('item')" item-value="PK" item-text="ITEM_CODE" :lstData="cboItem" v-model="selItem"></BaseSelect>
      </v-col>
      <v-col cols="2">
        <BaseSelect dense hide-details :label="$t('work_shift')" item-value="CODE" item-text="CODE_NM" :lstData="lstWorkShift" v-model="itemWorkShift" disableSearch></BaseSelect>
      </v-col>
      <v-col cols="1">
        <BaseSelect dense hide-details :label="$t('mold')" item-value="PK" item-text="MOLD_CODE" :lstData="cboMold" v-model="selMold"></BaseSelect>
      </v-col>
      <v-col cols="1">
        <BaseSelect dense hide-details :label="$t('cav')" item-value="PK" item-text="CAVITY_CODE" :lstData="cboCav" v-model="selCav" disableSearch></BaseSelect>
      </v-col>
      <v-col cols="1">
        <BaseDatePicker start :label="$t('insp_from')" v-model="dtFrom" />
      </v-col>
      <v-col cols="1">
        <BaseDatePicker default :label="$t('insp_to')" v-model="dtTo" />
      </v-col>
      <v-col>
        <div class="d-flex">
          <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('DataSel')" :disabled="isProcessing" />
        </div>
      </v-col>
    </v-row>
    <v-row dense class="pa-2">
      <v-col cols="2">
        <BaseSelect dense hide-details :label="$t('contents')" item-value="PK" item-text="SPEC_NM" :lstData="lstContent" v-model="itemContent" disableSearch></BaseSelect>
      </v-col>
      <v-col cols="2">
        <BaseSelect dense hide-details :label="$t('standard')" item-value="PK" item-text="SPEC_NM" :lstData="lstStandard" v-model="itemStandard" disableSearch></BaseSelect>
      </v-col>
      <v-col cols="2">
        <BaseSelect dense hide-details :label="$t('method')" item-value="PK" item-text="SPEC_NM" :lstData="lstMethod" v-model="itemMethod"  disableSearch></BaseSelect>
      </v-col>
    </v-row>
    <v-row dense class="border border-secondary">
      <v-col cols="6" class="pa-1">
        <v-row dense>
          <DataGridView column-resizing-mode="widget" ref="grdData1" :setting="true" :multiselect="true" :max_height="heightGrdD" :header="headerGrdD1" sel_procedure="LG_SEL_9620140_1_NOCACHE" :filter_paras="[]" upd_procedure="null" :update_paras="[]" />
        </v-row>
      </v-col>
      <v-col cols="6"> 
        <LineChart ref="lineChart" :options="{...addtionalOptions}" :data="{...chartData1}" :height="initHeight" />
     </v-col>
    </v-row>
    <!--===[E][layout]===-->

    <!--===[B][include component tag]===-->
    <GwLoading :visible="gwLoading" />
    <!--===[E][include component tag]===-->
  </v-container>
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->

<script>
/*===[B][import components address]==================*/
import moment from "moment";

/*===[E][import components address]==================*/
export default {
  layout: "default",
  middleware: "user",
  /*===[B][components]===================*/
  components: {
    LineChart: () => import("@/components/control/LineChartV2"),
  },
  /*===[B][data]=========================*/
  data: () => ({
    addtionalOptions:{scales: { y: {min: 54.5,max:55}}},
    lstWorkShift:[],
    itemWorkShift:"",
    headerGrdD1:[],
    headerGrdD2:[],
    lstContent:[],
    lstStandard:[],
    lstMethod:[],
    itemContent:"",
    itemStandard:"",
    itemMethod:"",
    parentHeight: 0,
    childrenHeight: 0,
    gwLoading: false,
    actClick: "Action CLick",
    data: [],
    cboList1: [],
    selList1: "",
    cboItem: [],
    selItem: "",
    cboMold: [],
    selMold: "",
    cboCav: [],
    selCav: "",
    dtFrom: "",
    dtTo: "",
    chartData1: {
        labels: [],
        datasets: []
    },
    chartData2: {
        labels: [],
        datasets: []
    },
  }),
  /*===[B][created]======================*/
  async created() {
    this.initControl("Item");
    this.initControl("Work");
    this.getContent()
    this.initHeader()
  },
  /*===[B][watch]========================*/
  watch: {
    itemStandard(val) {
      this.itemMethod = ""
      this.getMethod()
    },
    itemContent(val) {
      this.lstMethod = []
      this.itemMethod = ""
      this.itemStandard = ""
      this.getStandard()
    },
    selItem(val) {
      if (val) {
        this.initControl("Mold");
        this.lstMethod = []
        this.lstStandard = []
        this.itemMethod = ""
        this.itemStandard = ""
        this.itemContent = ""
        this.getContent();
      }
    },
    selMold(val) {
      if (val) {
        this.initControl("Cav");
      }
    },
  },
  /*===[B][computed]======================*/
  computed: {
    heightGrdD() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.3;
      } else {
        return this.windowHeight * 0.3;
      }
    },
    user() {
      return this.$store.getters["auth/user"];
    },
    initHeight() {
      let _initHeight = this._calculateHeight(this.formContainerHeight, 80) / 3;
      return _initHeight;
    },
    filterParas() {
      const _filterParas = [this.selItem, this.selMold, this.selCav, this.dtFrom, this.dtTo, this.itemContent, this.itemStandard, this.itemMethod, this.itemWorkShift];
      return _filterParas;
    },
    // addtionalOptions() {
    //   return {
    //     scales: {
    //       y:{
    //         min: 54.5,
    //         max: 55
    //       },
    //     }
    //   }
    // }
  },
  /*===[B][mounted]======================*/
  mounted() {},
  /*===[B][methods]======================*/
  methods: {
    async getMethod() {
      const dsoMethod = {
        type: "list",
        selpro: "LG_SEL_9620130_MST",
        para: [this.selItem, "9", this.itemContent, this.itemStandard],
      };
      const resMethod = await this._dsoCall(dsoMethod, "select", false);
      if (resMethod != null && resMethod.length > 0) {
        this.lstMethod = resMethod;
      }
    },
    async getStandard() {
      const dsoStandard = {
        type: "list",
        selpro: "LG_SEL_9620130_MST",
        para: [this.selItem, "8", this.itemContent,""],
      };
      const resStandard = await this._dsoCall(dsoStandard, "select", false);
      if (resStandard != null && resStandard.length > 0) {
        this.lstStandard = resStandard;
      }
    },
    async getContent() {
      const dsoContent = {
        type: "list",
        selpro: "LG_SEL_9620130_MST",
        para: [this.selItem, "7","",""],
      };
      const resContent = await this._dsoCall(dsoContent, "select", false);
      if (resContent != null && resContent.length > 0) {
        this.lstContent = resContent;
      }
    },
    /*===[B][Load-Data]================*/
    async initControl(_action, obj = "") {
      let _selpro = "";
      let _para = "";
      switch (_action) {
        case "Item":
          _selpro = "LG_SEL_9620130_ITEM_v2";
          _para = ["F"];
          break;
        case "Mold":
          _selpro = "LG_SEL_9620130_MOLD_NC";
          _para = [this.selItem];
          break;
        case "Cav":
          _selpro = "LG_SEL_9620130_CAV_NC";
          _para = [this.selMold];
          break;
        case "Work":
          _selpro = "LG_SEL_9620140_WORKSHIFT";
          _para = ['LGPC0020'];
          break;
      }
      const _dsoInit = {
        type: "list",
        selpro: _selpro,
        para: _para,
      };
      const _rtnInitControl = await this._dsoCall(_dsoInit, "select", false);
      if (_rtnInitControl) {
        switch (_action) {
          case "Item":
            this.cboItem = _rtnInitControl;
            if(_rtnInitControl.length > 0) this.selItem = _rtnInitControl[0].PK;
            break;
          case "Mold":
            this.cboMold = _rtnInitControl;
            if(_rtnInitControl.length > 0) this.selMold = _rtnInitControl[0].PK;
            break;
          case "Cav":
            this.cboCav = _rtnInitControl;
            if(_rtnInitControl.length > 0) this.selCav = _rtnInitControl[0].PK;
            break;
          case "Work":
            this.lstWorkShift = _rtnInitControl;
            if(_rtnInitControl.length > 0) this.itemWorkShift = _rtnInitControl[0].CODE;
            break;
        }
      }
    },
    async loadMinMaxofChart(){
      const dso1 = {
        type: "list",
        selpro: "LG_SEL_9620140_5",
        para: this.filterParas
      };
      const res1 = await this._dsoCall(dso1, "select", false);
      if(res1.length>0){
        const obj1 = res1[0]
        let obj2 = { scales: { y: { min: obj1.MIN, max: obj1.MAX }}}
        this.addtionalOptions = obj2
      }
    },
    /*===[B][event click]==============*/
    async onClick(_action, _obj = "") {
      this.actClick = _action;
      switch (_action) {
        case "DataSel":
          this.loadHeaderDynamic()
          this.loadDataGrid1()
          this.loadMinMaxofChart()
          this.onClick("ChartR1");
          // this.onClick("ChartR2");
          break;
        case "ChartR1":
          
          const dsoChartR1 = {
            type: "list",
            selpro: "LG_SEL_9620130_CHARTR1_X_v2",
            para: this.filterParas,
          };
          let rtnChartR1 = await this._dsoCall(dsoChartR1, "select", false);
          if (rtnChartR1) {
            rtnChartR1.forEach((ee1,idx) => {
              ee1.SEQ = idx+1
            });
            this.chartData1.labels = rtnChartR1.map(item => item.SEQ);
            this.chartData1.datasets = [
                { label: 'LSL Value', borderColor:'#ff0000', data: rtnChartR1.map(item => item.LSL) }, 
                { label: 'LCL Value', borderColor:'#FFA500', data: rtnChartR1.map(item => item.LCL) }, 
                { label: 'UCL Value', borderColor:'#FFA500', data: rtnChartR1.map(item => item.UCL) }, 
                { label: 'USL Value', borderColor:'#ff0000', data: rtnChartR1.map(item => item.USL) },
                // { label: 'NUM_1 Value', borderColor:this._randomRGB(), data: rtnChartR1.map(item => item.NUM_1) },
                // { label: 'NUM_2 Value', borderColor:this._randomRGB(), data: rtnChartR1.map(item => item.NUM_2) }
            ]
            const dsoPoint = {
              type: "list",
              selpro: "LG_SEL_9620140_4",
              para: this.filterParas,
            };
            const resPoint = await this._dsoCall(dsoPoint, "select", false);
            if (resPoint.length > 0) {
              resPoint.forEach(ee1 => {
                let field1 = ee1.SEQ.toString()
                let obj = {
                  label: 'vị trí ' + field1.slice(4,99), borderColor: this._randomRGB(), data: rtnChartR1.map(item => item[ee1.SEQ])
                }
                this.chartData1.datasets.push(obj)
              });
            }
          }
          break;
        case "ChartR2":
          const dsoChartR2 = {
            type: "list",
            selpro: "LG_SEL_9620130_CHARTR2_R",
            para: this.filterParas,
          };
          const rtnChartR2 = await this._dsoCall(dsoChartR2, "select", false);
          if (rtnChartR2) {
            this.chartData2.labels = rtnChartR2.map(item => item.STD_YMD);            
            this.chartData2.datasets = [
                { label: 'Max - Min', borderColor:this._randomRGB(), data: rtnChartR2.map(item => item.MAX_MIN_VAL) }
            ]
          }
          break;
      }
    },
    onlyUnique(value, index, self) {
      return self.indexOf(value) === index;
    },
    async loadHeaderDynamic(){
      let startCols = [
        {
          caption: this.$t('may_duc'), alignment: 'center',
          columns: [
            {
              caption: this.$t('ngay'), alignment: 'center',
              columns: [
                { 
                  caption: this.$t('gio'), alignment: 'center',
                  columns: [
                    { dataField: 'INSPECT', caption: this.$t('Cavity'), allowEditing: false, },
                  ]
               },
              ]
            },
          ],
        },
        { dataField: 'SEQ', caption: this.$t('vi_tri'), allowEditing: false, visible: true },
      ]
      let endCols = { caption: this.$t('line'), alignment: 'center', columns: [], }
      const dsoHeader = {
        type: "list",
        selpro: "LG_SEL_9620140_3",
        para: this.filterParas,
      };
      const resHeader = await this._dsoCall(dsoHeader, "select", false);
      endCols.caption = this.$t(resHeader[0].LINE_ID)
      let arr01 = []
      resHeader.forEach(ee1 => {
        arr01.push(ee1.WORK_DT)
      });
      let uniqueArr01 = arr01.filter(this.onlyUnique)
      uniqueArr01.forEach(ee2 => {
        let date01 = moment(new Date(moment(ee2, "YYYYMMDD"))).format("DD/MM/YYYY")
        let obj1 = {
          caption: this.$t(date01), alignment: 'center',
          columns: [
          ]
        }
        resHeader.forEach(ee3 => {
          if(ee3.WORK_DT == ee2){
            let colName=""
            switch (ee3.TIME_COL) {
              case 'ATT01': if (this.itemWorkShift == "X") colName = "07~08"; else colName = "19~20"; break;
              case 'ATT02': if (this.itemWorkShift == "X") colName = "08~09"; else colName = "20~21"; break;
              case 'ATT03': if (this.itemWorkShift == "X") colName = "09~10"; else colName = "21~22"; break;
              case 'ATT04': if (this.itemWorkShift == "X") colName = "10~11"; else colName = "22~23"; break;
              case 'ATT05': if (this.itemWorkShift == "X") colName = "11~12"; else colName = "23~00"; break;
              case 'ATT06': if (this.itemWorkShift == "X") colName = "12~13"; else colName = "00~01"; break;
              case 'ATT07': if (this.itemWorkShift == "X") colName = "13~14"; else colName = "01~02"; break;
              case 'ATT08': if (this.itemWorkShift == "X") colName = "14~15"; else colName = "02~03"; break;
              case 'ATT09': if (this.itemWorkShift == "X") colName = "15~16"; else colName = "03~04"; break;
              case 'ATT10': if (this.itemWorkShift == "X") colName = "16~17"; else colName = "04~05"; break;
              case 'ATT11': if (this.itemWorkShift == "X") colName = "17~18"; else colName = "05~06"; break;
              case 'ATT12': if (this.itemWorkShift == "X") colName = "18~19"; else colName = "06~07"; break;
              default:
                break;
            }
            let obj2 = { 
              caption: this.$t(colName), alignment: 'center',
              columns: [
                { dataField: ee3.WORK_DT + "_" + ee3.TIME_COL, caption: this.$t(resHeader[0].CAV), allowEditing: false, dataType: "number", formatFloat: 3,},
              ]
            }
            obj1.columns.push(obj2)
          }
        });
        endCols.columns.push(obj1)
      });
      startCols.push(endCols)
      this.headerGrdD1 = startCols
    },
    async loadDataGrid1() {
      const dso1 = {
        type: "list",
        selpro: "LG_SEL_9620140_1_V2_NOCACHE",
        para: this.filterParas,
      };
      let res1 = await this._dsoCall(dso1, "select", false);
      if(res1.length>0){
        res1.forEach(ee1 => {
          ee1["INSPECT"] = `Internal spec ${ee1.MIN}~${ee1.MAX} (${ee1.SPEC_UNIT_PK})`
        });
        this.$refs.grdData1.setDataSource(res1)
      }
    },
    initHeader(){
    }
    /*===[B][return dlg]==============*/
    /*===[B][event grid]==============*/
  },
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 9620130 INSPECTION CHART  ]
[crate][vng-154/dvg 2023-04-28 09:00 AM] 
*********************Modify info**********************  

******************************************************
Notes: 
=====================================================================-->
