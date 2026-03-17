<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
  <v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row dense class="pa-2">
      <v-col offset-md="2" cols="2">
        <BaseSelect dense hide-details :label="$t('item')" item-value="PK" item-text="ITEM_CODE" :lstData="cboItem" v-model="selItem"></BaseSelect>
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
      <v-col offset-md="2" cols="2">
        <BaseSelect dense hide-details :label="$t('contents')" item-value="PK" item-text="SPEC_NM" :lstData="lstContent" v-model="itemContent" :text_all="$t('all')" disableSearch></BaseSelect>
      </v-col>
      <v-col cols="2">
        <BaseSelect dense hide-details :label="$t('standard')" item-value="PK" item-text="SPEC_NM" :lstData="lstStandard" v-model="itemStandard" :text_all="$t('all')" disableSearch></BaseSelect>
      </v-col>
      <v-col cols="2">
        <BaseSelect dense hide-details :label="$t('method')" item-value="PK" item-text="SPEC_NM" :lstData="lstMethod" v-model="itemMethod" :text_all="$t('all')" disableSearch></BaseSelect>
      </v-col>
      <!-- <v-col>
        <div class="d-flex">
          <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('DataSel')" :disabled="isProcessing" />
        </div>
      </v-col> -->
    </v-row>
    <v-row dense class="border border-secondary">
      <v-col cols="6" class="pa-1">
        <v-row dense>
          <v-col cols="12" class="pa-1">
            <v-row class="pa-2 pl-5">
              <span class="bg-success text-center">{{ $t("ins_master") }}</span>
            </v-row>
            <v-row class="pa-2 pl-5">
              <img height="200" :src="data.INS_MST_IMG"  @click="zoomImage1(1)"></img>
            </v-row>
          </v-col>
        </v-row>
      </v-col>
      <v-col cols="6"> 
        <LineChart ref="lineChart" :options="{...addtionalOptions}" :data="{...chartData}" :height="initHeight" />
     </v-col>
    </v-row>
    <v-row no-gutters class="pa-1 border border-secondary">
      <v-col cols="6" class="pa-1">
        <v-row dense>
          <v-col cols="12" class="pa-1">
            <v-row class="pa-2 pl-5">
              <span class="bg-success text-center">{{ $t("ins_result") }}</span>
            </v-row>
            <v-row class="pa-2 pl-5">
              <img height="200" :src="data.INSP_ENTRY_D_IMG"  @click="zoomImage1(2)"></img>
            </v-row>
          </v-col>
        </v-row>
      </v-col>
      <v-col cols="6"> 
        <LineChart ref="lineChart2" :data="{...chartData2}" :height="initHeight" />
        </v-col>
    </v-row>
    <v-row dense class="pa-1 border border-secondary">
      <v-col cols="6">
        <v-row>
          <v-col cols="2">{{ $t("ins_mst_max") }}</v-col>
          <v-col cols="2">
            <BaseInput outlined v-model="data.INS_MST_MAX" number readonly :precision="data.INS_MST_DECIMAL" />
          </v-col>
          <v-col cols="2">{{ $t("ins_mst_min") }}</v-col>
          <v-col cols="2">
            <BaseInput outlined v-model="data.INS_MST_MIN" number readonly :precision="data.INS_MST_DECIMAL" />
          </v-col>
          <v-col cols="2">{{ $t("comp_field_sn") }}</v-col>
          <v-col cols="2">
            <BaseInput outlined v-model="data.COMP_FIELD_SN" number readonly :precision="data.INS_MST_DECIMAL" />
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="2">{{ $t("ins_mst_ucl") }}</v-col>
          <v-col cols="2">
            <BaseInput outlined v-model="data.INS_MST_UCL" number readonly :precision="data.INS_MST_DECIMAL"/>
          </v-col>
          <v-col cols="2">{{ $t("ins_mst_lcl") }}</v-col>
          <v-col cols="2">
            <BaseInput outlined v-model="data.INS_MST_LCL" number readonly  :precision="data.INS_MST_DECIMAL"/>
          </v-col>
          <v-col cols="2">{{ $t("comp_field_cm") }}</v-col>
          <v-col cols="2">
            <BaseInput outlined v-model="data.COMP_FIELD_CM" number readonly :precision="data.INS_MST_DECIMAL"/>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="2">{{ $t("comp_field_tolerance") }}</v-col>
          <v-col cols="2">
            <BaseInput outlined v-model="data.COMP_FIELD_TOLERANCE" number readonly :precision="data.INS_MST_DECIMAL"/>
          </v-col>
          <v-col cols="2">{{ $t("comp_field_tolerance_2") }}</v-col>
          <v-col cols="2">
            <BaseInput outlined v-model="data.COMP_FIELD_TOLERANCE_2" number readonly :precision="data.INS_MST_DECIMAL"/>
          </v-col>
          <v-col cols="2">{{ $t("ins_mst_decimal") }}</v-col>
          <v-col cols="2">
            <BaseInput outlined v-model="data.INS_MST_DECIMAL" number readonly :precision="0"/>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="2">{{ $t("ins_result_qty_of_data") }}</v-col>
          <v-col cols="2">
            <BaseInput outlined v-model="data.INS_RESULT_QTY_OF_DATA" number readonly :precision="data.INS_MST_DECIMAL"/>
          </v-col>
          <v-col cols="2">{{ $t("ins_result_data_max") }}</v-col>
          <v-col cols="2">
            <BaseInput outlined v-model="data.INS_RESULT_DATA_MAX" number readonly :precision="data.INS_MST_DECIMAL"/>
          </v-col>
          <v-col cols="2">{{ $t("ins_result_data_min") }}</v-col>
          <v-col cols="2">
            <BaseInput outlined v-model="data.INS_RESULT_DATA_MIN" number readonly :precision="data.INS_MST_DECIMAL"/>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="2"> </v-col>
          <v-col cols="2"> </v-col>
          <v-col cols="2">{{ $t("ins_result_data_avg") }}</v-col>
          <v-col cols="2">
            <BaseInput outlined v-model="data.INS_RESULT_DATA_AVG" number readonly :precision="data.INS_MST_DECIMAL"/>
          </v-col>
          <v-col cols="2">{{ $t("ins_result_data_stdev") }}</v-col>
          <v-col cols="2">
            <BaseInput outlined v-model="data.INS_RESULT_DATA_STDEV" number readonly :precision="data.INS_MST_DECIMAL"/>
          </v-col>
        </v-row>
      </v-col>
      <v-col cols="6">
        <LineChart ref="lineChart3" :data="{...chartData3}" :height="initHeight" />
      </v-col>
    </v-row>
    <!--===[E][layout]===-->

    <!--===[B][include component tag]===-->
    <GwLoading :visible="gwLoading" />
    <view-file ref="refViewFile" :imageSend="imageSend"/>
    <!--===[E][include component tag]===-->
  </v-container>
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->

<script>
/*===[B][import components address]==================*/
  import ViewFile from  '@/pages/96/20/9620110_3';
/*  */

/*===[E][import components address]==================*/
export default {
  layout: "default",
  middleware: "user",
  /*===[B][components]===================*/
  components: {
    ViewFile,
    LineChart: () => import("@/components/control/LineChartV2"),
  },
  /*===[B][data]=========================*/
  data: () => ({
    lstContent:[],
    lstStandard:[],
    lstMethod:[],
    itemContent:"",
    itemStandard:"",
    itemMethod:"",
    imageSend: null,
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
    chartData: {
        labels: [],
        datasets: []
    },
    chartData2: {
        labels: [],
        datasets: []
    },
    chartData3: {
        labels: [],
        datasets: []
    }
  }),
  /*===[B][created]======================*/
  async created() {
    this.initControl("Item");
    this.data = {
      INS_MST_MAX: 0,
      INS_MST_UCL: 0,
      COMP_FIELD_TOLERANCE: 0 /*MAX_MIN*/,
      INS_RESULT_QTY_OF_DATA: 0,
      INS_MST_MIN: 0,
      INS_MST_LCL: 0,
      COMP_FIELD_TOLERANCE_2: 0 /*(MAX-MIN)/2*/,
      INS_RESULT_DATA_MAX: 0,
      INS_RESULT_DATA_AVG: 0,
      COMP_FIELD_SN: 0 /*SN “=average(max, min)”*/,
      COMP_FIELD_CM: 0 /*CM “=average(UCL, LCL)”*/,
      INS_MST_DECIMAL: 0,
      INS_RESULT_DATA_MIN: 0,
      INS_RESULT_DATA_STDEV: 0,
      INS_MST_IMG: "",
      INSP_ENTRY_D_IMG:"",
    };
    this.getContent()
      // const dsoStandard = {
      //   type: "list",
      //   selpro: "LG_SEL_9620130_MST",
      //   para: [this.selItem,"8"],
      // };
      // const resStandard = await this._dsoCall(dsoStandard, "select", false);
      // if (resStandard != null && resStandard.length > 0) {
      //   this.lstStandard = resStandard;
      // }
      // const dsoMethod = {
      //   type: "list",
      //   selpro: "LG_SEL_9620130_MST",
      //   para: [this.selItem,"9"],
      // };
      // const resMethod = await this._dsoCall(dsoMethod, "select", false);
      // if (resMethod != null && resMethod.length > 0) {
      //   this.lstMethod = resMethod;
      // }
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
    user() {
      return this.$store.getters["auth/user"];
    },
    initHeight() {
      let _initHeight = this._calculateHeight(this.formContainerHeight, 80) / 3;
      return _initHeight;
    },
    filterParas() {
      const _filterParas = [this.selItem, this.selMold, this.selCav, this.dtFrom, this.dtTo, this.itemContent, this.itemStandard, this.itemMethod, ""];
      return _filterParas;
    },
    addtionalOptions() {
      return {
        scales: {
          value: {
            type: 'linear',
            display: true,
            position: 'left',
            title: {
              display: true,
              text: this.$t("value")
            }
          },
          avg: {
            type: 'linear',
            display: true,
            position: 'right',
            title: {
              display: true,
              text: this.$t("avg")
            }
          }
        }
      }
    }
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
    zoomImage1(val) {
      switch (val) {
        case 1:
          this.imageSend = this.data.INS_MST_IMG
          break;
        case 2:
          this.imageSend = this.data.INSP_ENTRY_D_IMG
          break;
        default:
          break;
      }
      this.$refs.refViewFile.dialogIsShow = true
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
        }
      }
    },
    emptyMaster() {
      this.data = {
        INS_MST_MAX: 0,
        INS_MST_UCL: 0,
        COMP_FIELD_TOLERANCE: 0 /*MAX_MIN*/,
        INS_RESULT_QTY_OF_DATA: 0,
        INS_MST_MIN: 0,
        INS_MST_LCL: 0,
        COMP_FIELD_TOLERANCE_2: 0 /*(MAX-MIN)/2*/,
        INS_RESULT_DATA_MAX: 0,
        INS_RESULT_DATA_AVG: 0,
        COMP_FIELD_SN: 0 /*SN “=average(max, min)”*/,
        COMP_FIELD_CM: 0 /*CM “=average(UCL, LCL)”*/,
        INS_MST_DECIMAL: 0,
        INS_RESULT_DATA_MIN: 0,
        INS_RESULT_DATA_STDEV: 0,
        INS_MST_IMG: "",
        INSP_ENTRY_D_IMG: "",
      };
    },
    /*===[B][event click]==============*/
    async onClick(_action, _obj = "") {
      this.actClick = _action;
      switch (_action) {
        case "DataSel":
          this.emptyMaster()
          await this.onClick("INS");
          await this.onClick("ChartR1");
          await this.onClick("ChartR2");
          await this.onClick("ChartR3");
          break;
        case "INS":
          const dsoINS = {
            type: "list",
            selpro: "LG_SEL_9620130_INS",
            para: [...this.filterParas],
          };
          const rtnINS = await this._dsoCall(dsoINS, "select", false);
          if (rtnINS.length>0) {
            this.data = rtnINS[0];
            if(rtnINS[0].INS_MST_IMG == null) rtnINS[0].INS_MST_IMG = {data:""}
            if(rtnINS[0].INSP_ENTRY_D_IMG == null) rtnINS[0].INSP_ENTRY_D_IMG = {data:""}
            let base64String1 = this._arrayBufferToBase64(rtnINS[0].INS_MST_IMG.data);
            this.data.INS_MST_IMG = "data:image/png;base64, " + base64String1;
            let base64String2 = this._arrayBufferToBase64(rtnINS[0].INSP_ENTRY_D_IMG.data);
            this.data.INSP_ENTRY_D_IMG = "data:image/png;base64, " + base64String2;
          }
          break;
        case "ChartR1":
          const dsoChartR1 = {
            type: "list",
            selpro: "LG_SEL_9620130_CHARTR1_X",
            para: [...this.filterParas],
          };
          const rtnChartR1 = await this._dsoCall(dsoChartR1, "select", false);
          if (rtnChartR1) {
            this.chartData.labels = rtnChartR1.map(item => item.STD_YMD);            
            this.chartData.datasets = [
                { label: 'CM Value', borderColor:this._randomRGB(), borderDash: [5, 5], data: rtnChartR1.map(item => item.CM), order: 1, yAxisID: "value" }, 
                { label: 'LCL Value', borderColor:this._randomRGB(), borderDash: [5, 5], data: rtnChartR1.map(item => item.LCL), order: 1, yAxisID: "value" }, 
                { label: 'UCL Value', borderColor:this._randomRGB(), borderDash: [5, 5], data: rtnChartR1.map(item => item.UCL), order: 1, yAxisID: "value" }, 
                { label: 'AVG Value', borderColor: this._randomRGB(), data: rtnChartR1.map(item => item.AVG_VAL), order: 0, yAxisID: "avg" }
            ]
          }
          break;
        case "ChartR2":
          const dsoChartR2 = {
            type: "list",
            selpro: "LG_SEL_9620130_CHARTR2_R",
            para: [...this.filterParas],
          };
          const rtnChartR2 = await this._dsoCall(dsoChartR2, "select", false);
          if (rtnChartR2) {
            this.chartData2.labels = rtnChartR2.map(item => item.STD_YMD);            
            this.chartData2.datasets = [
                { label: 'Max - Min', borderColor:this._randomRGB(), data: rtnChartR2.map(item => item.MAX_MIN_VAL) }
            ]
          }
          break;
        case "ChartR3":
          const dsoChartR3 = {
            type: "list",
            selpro: "LG_SEL_9620130_CHARTR3_S",
            para: [...this.filterParas],
          };
          const rtnChartR3 = await this._dsoCall(dsoChartR3, "select", false);
          // console.log("rtnChartR3", rtnChartR3)
          if (rtnChartR3) {
            /* chổ nayt2 nha a Bảo */
            this.chartData3.labels = rtnChartR3.map(item => item.STD_YMD);            
            this.chartData3.datasets = [
                { label: 'Stadard DIV', borderColor:this._randomRGB(), data: rtnChartR3.map(item => item.STANDIV_VAL) }
            ]
          }
          break;
      }
    },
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
