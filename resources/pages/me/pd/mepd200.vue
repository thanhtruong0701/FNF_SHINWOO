<template>
  <div>
    <GwGridLayout flat dense containerClass="py-0 px-1" percentHeight="90" @callBackHeight="parentLayoutHeight = $event">
      <GwGridLayout child dense flat align="start" colsPerRow="2" colspan="3" containerClass="py-0 px-1" :containerHeight="parentLayoutHeight-10" @callBackHeight="childLayoutHeight = $event">
        <BaseSelect
          colspan="12"
          item-value="PK"
          item-text="TEXT"
          :label="$t('work_proc')"
          :lstData="process_list"
          v-model="selected_process"
        />
        <BaseSelect
          colspan="12"
          item-value="PK"
          item-text="TEXT"
          :label="$t('line')"
          :lstData="line_list"
          v-model="selected_line"
        />
        <BaseDatePicker
          null
          v-model="map_date_from"
          start
          :label="$t('work_date_from')"
        />
        <BaseDatePicker
          null
          v-model="map_date_to"
          default
          :label="$t('work_date_to')"
        />
        <BaseSelect
          item-value="CODE"
          item-text="TEXT"
          :label="$t('shift')"
          :lstData="shift_list"
          v-model="selected_shift"
        />
        <BaseInput :label="$t('item')" v-model="item_name" />
        <BaseInput :label="$t('mold_id')" v-model="mold_id" />
        <BaseSelect
          item-value="PK"
          item-text="TEXT"
          :label="$t('status')"
          :lstData="status_list"
          v-model="selected_status"
        />
        <BaseInput colspan="9" :label="$t('barcode')" v-model="barcode" />
        <GwFlexBox colspan="3" justify="end">
          <BaseButton icon_type="search" @onclick="$refs.grdMaster.loadData()" />
        </GwFlexBox>
        <DataGridView
          colspan="12"
          ref="grdMaster"
          select_mode="Single"
          :auto_load="true"
          :max_height="gridLeftHeight"
          @cellClick="onCellClickMaster"
          sel_procedure="LG_SEL_MEPD070_M_2_NOCACHE"
          :filter_paras="[
            this.selected_process,
            this.selected_line,
            this.map_date_from,
            this.map_date_to,
            this.selected_shift,
            this.item_name,
            this.mold_id,
            this.selected_status,
            this.barcode,
          ]"
          :header="[
            {
              dataField: 'SEQ',
              caption: this.$t('seq'),
              allowEditing: false,
            },
            {
              dataField: 'BARCODE_NO',
              caption: this.$t('barcode'),
              allowEditing: false,
            },
            {
              dataField: 'ITEM_NAME',
              caption: this.$t('item_name'),
              allowEditing: false,
            },
            {
              dataField: 'WP_NAME',
              caption: this.$t('work_process'),
              allowEditing: false,
            },
            {
              dataField: 'LINE_NAME',
              caption: this.$t('LINE_NAME'),
              allowEditing: false,
            },
            {
              dataField: 'WORK_DT',
              caption: this.$t('date'),
              allowEditing: false,
            },
          ]"
        />
      </GwGridLayout>

      <GwGridLayout child dense flat align="start" colspan="9" containerClass="py-0 px-1" :containerHeight="parentLayoutHeight-10">
        <DataGridView
          ref="grdDetail01"
          select_mode="Single"
          :auto_load="true"
          :max_height="gridRightHeight"
          @setDataSource="onAfterLoad"
          @cellClickData="onCellClickGrdSearch"
          @cellClick="onCellClickGridRight"
          sel_procedure="LG_SEL_MEPD070_01_2_NOCACHE"
          :filter_paras="[this.txtBuyerBoxBarcodePK]"
          :header="[
            {
              dataField: 'PK',
              caption: this.$t('pk'),
              allowEditing: false,
              alignment: 'center',
              visible: false,
            },
            {
              dataField: 'SEQ',
              caption: this.$t('level'),
              allowEditing: false,
            },
            {
              dataField: 'WP_NAME',
              caption: this.$t('prod_process'),
              allowEditing: false,
            },
            {
              dataField: 'ITEM_CODE',
              caption: this.$t('item_code'),
              allowEditing: false,
            },
            {
              dataField: 'ITEM_NAME',
              caption: this.$t('item_name'),
              allowEditing: false,
            },
            {
              dataField: 'ITEM_TYPE',
              caption: this.$t('item_type'),
              allowEditing: false,
              alignment: 'center',
            },
            {
              dataField: 'UOM',
              caption: this.$t('uom'),
              allowEditing: false,
              alignment: 'center',
            },
            {
              dataField: 'LOT_NO',
              caption: this.$t('lot_no'),
              allowEditing: false,
              alignment: 'center',
            },
            {
              dataField: 'ITEM_BC',
              caption: this.$t('box_no'),
              allowEditing: false,
              alignment: 'center',
            },
            {
              dataField: 'RESULT_QTY',
              caption: this.$t('result_qty'),
              allowEditing: false,
              dataType: 'number',
              formatFloat: 0,
              width: 80,
            },
            {
              dataField: 'CONS_QTY',
              caption: this.$t('cons_qty'),
              allowEditing: false,
              dataType: 'number',
              formatFloat: 0,
              width: 80,
            },
            {
              dataField: 'LINE_NAME',
              caption: this.$t('line_name '),
              allowEditing: false,
            },
            {
              dataField: 'WORK_DT',
              caption: this.$t('work_dt'),
              allowEditing: false,
              alignment: 'center',
              dataType: 'date',
            },
            {
              dataField: 'PROD_TIME',
              caption: this.$t('prod_time'),
              allowEditing: false,
              alignment: 'center',
            },
            {
              dataField: 'CHARGER_NM',
              caption: this.$t('charger_nm'),
              allowEditing: false,
              alignment: 'center',
            },
            {
              dataField: 'CASTING_YN',
              caption: this.$t('casting_yn '),
              allowEditing: false,
              visible: false,
            },
            {
              dataField: 'FROM_TIME',
              caption: this.$t('from_time '),
              allowEditing: false,
              visible: false,
            },
            {
              dataField: 'TO_TIME',
              caption: this.$t('to_time '),
              allowEditing: false,
              visible: false,
            },
            {
              dataField: 'LINE_ID',
              caption: this.$t('line_id '),
              allowEditing: false,
              visible: false,
            },
          ]"
        />
           <GwTransition>
          <v-card outlined :height="chartHeight"  v-if="chartIsShow">
            <v-row class="d-flex justify-between align-center py-0 px-2">
              <v-col cols="2">
                  <BaseSelect
                item-value="group_id"
                item-text="group_nm"
                :label="$t('tag_group')"
                return-object
                :lstData="tag_group_list"
                v-model="selected_group"
              />
              </v-col>
             <v-col cols="4">
                <BaseSelect
                  item-value="tag_id"
                  item-text="tag_nm"
                  multiple
                  :checkAll="true"
                  :label="$t('tags')"
                  :lstData="tags_list"
                  v-model="selected_tags"
              />
              </v-col>
                 <v-col cols="2">
                 <BaseInput :label="$t('tag_group_remark')" v-model="tag_group_remark" />
              </v-col>
       
              <v-col cols="2">
                 <BaseSelect
                  :label="$t('xaxis')"
                  v-model="xaxis"
                  :lstData="xaxis_list"
                  item-text="NAME"
                  item-value="CODE"
                />
              </v-col>
               <v-col  cols="2">
                   <v-card outlined >
                     <v-row >
                       <v-col  lg="8" class="pl-3 pa-0"><BaseInput :label="$t('step_size')" v-model="chartStepSize"  ></BaseInput></v-col>
                      <v-col  lg="4" class="d-flex justify-center align-center pa-0"><BaseButton btn_type="icon" icon_type="reset"  :disabled="false" @onclick="resetStepSize"/></v-col>
                     </v-row>
                   </v-card>
              </v-col>
              
              
            </v-row>
            <v-row class="d-flex justify-between align-center py-0 px-2">
              <v-col cols="12">
                   <line-chart
                  ref="abctest"
                  :data="data"
                   @chartResetZoom="resetZoom"
                    @chartDisplayPoint="displayPoint"
                ></line-chart>
              </v-col>
           
            </v-row>
          </v-card>
        </GwTransition>
        <v-btn dark small colspan="4" :depressed="chartIsShow" :outlined="!chartIsShow" :color="currentTheme" @click="chartIsShow = !chartIsShow">
          <span>{{ chartIsShow ? $t("graph") : $t("table") }}</span>
        </v-btn>
        <BaseInput readonly colspan="2" :label="$t('box_no')" v-model="masterDetail.ITEM_BC" />
        <BaseInput readonly colspan="2" :label="$t('line_name')" v-model="masterDetail.LINE_NAME" />
        <BaseInput readonly colspan="2" :label="$t('work_date')" v-model="masterDetail.WORK_DT" />
        <BaseInput readonly colspan="2" :label="$t('prod_time')" v-model="masterDetail.PROD_TIME" />
        
        <BaseGridView
          ref="grdCasting"
          :editable="true"
          :selectionmode="'singlerow'"
          :headertype="1"
          :height="gridRightHeight"
          :showaggregates="false"
          :showstatusbar="false"
          :statusbarheight="120"
          :header="castingHeader"
          sel_procedure="mes_sel_meca010_casting_toyo"
          :filter_paras="[from_date, to_date, selectedLine]"
        />
     
      </GwGridLayout>
    </GwGridLayout>
    <CancelPalletConfirmDialog
      ref="refCancelPalletConfirm"
      :dialogInfo="[$t('do_you_want_cancel_pallet'), 'warning']"
      @onConfirm="onCancelPallet()"
    />
    <DeleteMapConfirmDialog
      ref="refDeleteMapConfirm"
      :dialogInfo="[$t('do_you_want_delete_map'), 'warning']"
      @onConfirm="onDeleteMap()"
    />
    <EmployeeDialog
      ref="refEmployeeDialog"
      @callBackData="callBackEmployee"
      :multiSelectMode="false"
    />
  </div>
</template>

<script>
import LineChart from "@/components/control/LineChart.vue";
import "chartjs-adapter-date-fns";
import { vi } from "date-fns/locale";
export default {
  name: "pallet-creation-dialog",
  components: {
    CancelPalletConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    DeleteMapConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
     "line-chart": LineChart,
  },

  props: {},

  data: () => ({
    grdHeight11: 100,
    grdHeight12: 100,
    rowHeight00: 28,
    grdHeight00: 30,

    process_list: [],
    line_list: [],
    shift_list: [],
    status_list: [],

    selected_process: null,
    selected_line: null,
    map_date_from: null,
    map_date_to: null,
    selected_shift: null,
    item_name: null,
    mold_id: null,
    selected_status: null,
    barcode: null,

    txtBuyerBoxBarcodePK: null,
    txtBuyerBarcode: null,
    empName: null,
    empPK: null,
    palletPK: null,
    palletNo: "-",
    itemInfo: "-",
    status: "",
    customer: "",
    sopoNo: "-",
    boxQty: 0,
    boxGoodsQty: 0,
    scanningQty: 0,
    scanningGoodsQty: 0,

    from_date: "",
    to_date: "",
    selectedLine: "",
    castingHeader: [],

    mapDate: "",

    txtRandPointID: 0, //1660386528576682,
    txtRandExecKey: 0,

    mapDateFrom: "",
    mapDateTo: "",
    customer_name: "",
    searchNo: "",
    worker_name: "",
    item_name: "",
    processing_box: "",
    buyer_box: "",

    parentLayoutHeight: 0,
    childLayoutHeight: 0,
    chartIsShow: false,

    masterDetail: {},

     xaxis_list: [
      { CODE: "minute", NAME: "Minutes" },
      { CODE: "hour", NAME: "Hours" },
      { CODE: "day", NAME: "Days" },
      { CODE: "month", NAME: "Months" },
    ],
    xaxis: "minute",
    chartStepSize:null,
    reNewData: null,
    data: {},
    tag_group_list: [],
    selected_group: "",
    tags_list: [],
    selected_tags: [],
    tag_group_remark:"",
    group_tag:"",
    realData:[],
    point:false
  }),

  async created() {
    this.createHeader();
    this.empPK = this.user.THR_ABEMP_PK;
    this.empName = this.user.THR_ABEMP_PK ? this.user.USER_NAME : "";

    this.getWorkProcess();
    this.getShift();
    this.status_list = [
      { PK: "", TEXT: this.$t("all") },
      { PK: "1", TEXT: this.$t("save") },
      { PK: "3", TEXT: this.$t("confirm") },
      { PK: "4", TEXT: this.$t("prod_in") },
      { PK: "2", TEXT: this.$t("cancel") },
    ];

    this.grdHeight11 = this.heightGrdDetail01;
    this.grdHeight12 = this.heightGrdDetail02;
    await this.getGroupTag();
 
   
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdDetail01() {
      return this.windowHeight * 0.3;
    },
    heightGrdDetail02() {
      return this.windowHeight * 0.45;
    },
    heightGrdDetail03() {
      return this.windowHeight * 0.5;
    },

    gridLeftHeight() {
      return this._calculateHeight(this.childLayoutHeight, 55)
    },
    gridRightHeight() {
      return this._calculateHeight(this.childLayoutHeight, 40)
    },
      chartHeight() {
      return this._calculateHeight(this.childLayoutHeight,60)
    },

 
  },
  watch:{
      selected_group(){
        if(typeof this.selected_group=="string"){
          this.tag_group_remark=this.tag_group_list[0].remark
          this.stepSize=this.tag_group_list[0].step_size
          this.group_tag=this.selected_group
          this.getTags();
        }else{
          this.tag_group_remark=this.selected_group.remark
          this.stepSize=this.selected_group.step_size
          this.group_tag=this.selected_group.group_id
          this.getTags();
        }
          
    },
    
    selected_tags(){
        if(this.realData.length>0){
        this.onDrawChart()
      }
    },
      chartStepSize(){
     // console.log(this.reNewData)
     if(this.reNewData!=null){
           this.reNewData.yAxes[0].ticks.stepSize = this.chartStepSize;
      this.data = { ...this.reNewData };
      }
   
    },
     xaxis() {
      this.reNewData.xAxes[0].time.unit = this.xaxis;
      this.data = { ...this.reNewData };
    },
  },

  methods: {
     resetZoom(){
      this.onDrawChart()
    },
     displayPoint(){
      this.point=!this.point;
      this.onDrawChart();
    },
   async getTags(){
    this.tags_list=[]
     this.selected_tags=[]
     let result = await this._callProcedure(
            "mes_sel_meca020_tag_groups_detail_with_mt",
            ['','',this.group_tag,''],
            "Y"
            );
            if (result) {
            this.tags_list=result
            result.forEach(e => {
              this.selected_tags.push(e.tag_id)
            });
            }
      // if(this.realData.length>0){
      //   this.onDrawChart()
      // }
   },
    async getGroupTag(){
      
      let result = await this._callProcedure(
        "mes_sel_meca020_tag_groups",
        ['',''],
        "Y"
      );
      if (result) {
        this.tag_group_list=result
       // this.tag_group_list.unshift({ group_id:'ALL', group_nm:this.$t("select_tag_group") });
      }
      
    },

    async createHeader() {
      this.castingHeader = [
        { title: "machine_id", field: "machine_id", alignment: "center" },
        {
          title: "date_input",
          field: "date_input",
          width: 200,
          alignment: "center",
        },
        { title: "cycle_shot", field: "cycle_shot" },
        { title: "v_1st", field: "v_1st", format: "###,###,###.###" },
        { title: "v_2nd", field: "v_2nd", format: "###,###,###.###" },
        { title: "v_3rd", field: "v_3rd", format: "###,###,###.###" },
        {
          title: "high_speed_shot",
          field: "high_speed_shot",
          format: "###,###,###.###",
        },
        {
          title: "max_shot_speed",
          field: "max_shot_speed",
          format: "###,###,###.###",
        },
        {
          title: "cylinder_press",
          field: "cylinder_press",
          format: "###,###,###.###",
        },
        { title: "cast_press", field: "cast_press", format: "###,###,###.###" },
        {
          title: "biscuit_thickness",
          field: "biscuit_thickness",
          format: "###,###,###.###",
        },
        { title: "lock_g", field: "lock_g", format: "###,###,###.###" },
        {
          title: "low_speed_time",
          field: "low_speed_time",
          format: "###,###,###.###",
        },
        {
          title: "high_speed_shot_time",
          field: "high_speed_shot_time",
          format: "###,###,###.###",
        },
        {
          title: "h_speed_rise_up",
          field: "h_speed_rise_up",
          format: "###,###,###.###",
        },
        {
          title: "int_s_p_rise_up",
          field: "int_s_p_rise_up",
          format: "###,###,###.###",
        },
        { title: "cycle_time", field: "cycle_time", format: "###,###,###.###" },
        {
          title: "low_speed_stroke",
          field: "low_speed_stroke",
          format: "###,###,###.###",
        },
        {
          title: "high_speed_stroke",
          field: "high_speed_stroke",
          format: "###,###,###.###",
        },
        {
          title: "total_stroke",
          field: "total_stroke",
          format: "###,###,###.###",
        },
        {
          title: "low_speed_shot",
          field: "low_speed_shot",
          format: "###,###,###.###",
        },
        { title: "v_reject", field: "v_reject" },
        { title: "v_start", field: "v_start" },
      ];
    },
    resetStepSize(){this.chartStepSize=null},
    onSearch02() {
      this.$refs.grdChecking01.loadData();
    },

    onDelete02() {
      if (this.$refs.grdChecking01.getSelectRowsData().length == 0) {
        this.$refs.alertDialog.showAlert(
          "warning",
          "warning",
          "pls_choose_one_detail_to_delete"
        );
        return;
      } else {
        this.$refs.refDeleteMapConfirm.dialogIsShow = true;
      }
    },

    async onScanPallet(scan_type) {
      if (this.txtBuyerBoxBarcodePK == "" && scan_type == "1") {
        this.showNotification(
          "warning",
          this.$t("please_input_buyer_box_barcode"),
          "",
          4000
        );
      }
      if (this.txtBuyerBarcode == "" && scan_type == "2") {
        this.showNotification(
          "warning",
          this.$t("please_input_item_barcode"),
          "",
          4000
        );
      } else {
        this.$refs.grdDetail01.loadData();
        // const res = await this._callProcedure(
        //         "LG_PRO_MEPD050_SCAN_NOCACHE",
        //         [
        //           scan_type,
        //           scan_type == '1' ? this.txtBuyerBoxBarcodePK :  this.txtBuyerBarcode,
        //           this.txtRandPointID
        //         ]
        //       );
        //       if (res.length > 0) {
        //         if (res[0].STATUS == `000`) {
        //           this.$refs.grdDetail01.loadData();
        //           this.$refs.grdDetail02.loadData();
        //           this.$refs.grdMapping01.loadData();

        //         } else {
        //           if (res[0].STATUS_NM != null && res[0].STATUS_NM != "") {
        //             this.showNotification(
        //               "danger",
        //               res[0].STATUS_NM,
        //               "",
        //               4000
        //             );
        //           }
        //         }
        //       }
        //       if (scan_type == '1')
        //       {
        //         this.txtBuyerBoxBarcodePK = null;
        //         this.$refs.txtBuyerBoxBarcodePK.focus();
        //       }
        //       else
        //       {
        //         this.txtBuyerBarcode = null;
        //         this.$refs.txtBuyerBarcode.focus();
        //       }
      }

      // await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD050_SCAN_NOCACHE", para: [this.txtBuyerBoxBarcodePK]}, "update", false).then((res) => {
      //   if(res.length){
      //     this.palletPK = res[0].TLG_PA_PACKAGES_PK;
      //     this.palletNo = res[0].ITEM_BC;
      //     this.status = res[0].STATUS;
      //     this.itemInfo = res[0].ITEM_INFO;
      //     this.sopoNo = res[0].PO_NO;
      //     this.empPK = res[0].VALIDATE_EMP_PK;
      //     this.empName = res[0].VALIDATE_EMP_NM;
      //     this.$refs.grdDetail01.Clear();
      //     this.$refs.grdMapping01.loadData();
      //   }
      //   else{
      //     this.showNotification("danger", this.$t("warning"), this.txtBuyerBoxBarcodePK + " - " + this.$t("buyer_pallet_barcode_is_not_available"), 100);
      //   }
      // });
      // this.txtBuyerBoxBarcodePK = null;
      // this.$refs.txtBuyerBoxBarcodePK.focus();
    },

    onAfterLoadMapping01() {},

    onCellClickGrdSearch(_event) {      
      if(this.realData.length>0){
        this.onDrawChart()
      }
      if (_event.data) {
        let oldLine = this.selectedLine;
        let oldfrom_date = this.from_date;
        if (_event.data.CASTING_YN == 1) {
          this.from_date = _event.data.FROM_TIME;
          this.to_date = _event.data.TO_TIME;
          this.selectedLine = Number(_event.data.LINE_ID);
        }
        
        if (oldLine != this.selectedLine || oldfrom_date != this.from_date) {
          this.loadCasting();
        }
      }
    },

    onAfterLoad() {
      this.$refs.grdCasting.Clear();
      let reResearch = 0;
      let lstData = this.$refs.grdDetail01.getDataSource();
      for (let i = 0; i < lstData.length; i++) {
        if (lstData[i].CASTING_YN == 1) {
          reResearch = 1;
          this.from_date = lstData[i].FROM_TIME;
          this.to_date = lstData[i].TO_TIME;
          this.selectedLine = Number(lstData[i].LINE_ID);
          break;
        }
      }
      this.grdHeight11 = this.grdHeight00 + lstData.length * this.rowHeight00;
      if (reResearch == 1) {
        //this.$refs.grdCasting.loadData();
        this.loadCasting();
      }
    },

    async loadCasting() {
      // const dso = {
      //   type: "process",
      //   updpro: "mes_sel_meca010_casting_toyo",
      //   para: [this.from_date, this.to_date, this.selectedLine],
      // };
      // let result = await this._dsoCall(dso, 'select', false, true, "Y");
      let result = await this._callProcedure(
        "mes_sel_meca010_casting_toyo",
        [this.from_date, this.to_date, this.selectedLine],
        "Y"
      );
      if (result) {
        this.$refs.grdCasting.setDataSource(result);
        this.realData=result
        this.onDrawChart()
      }
    },

    async onDrawChart() {
      let data = JSON.parse(JSON.stringify(this.realData));
    let datasets = []
    let labels = [];
     data.forEach((e) => {
        let date = e.crt_dt;
        labels.push(date);
        })
        try {
       
      this.selected_tags.forEach((x,i) => {
          let tagData=[];
           let color = "#3171D3";
           let color_trans = "transparent";
             let selectedObj=this.tags_list.filter( q => q["tag_id"] == x);
          if (selectedObj[0].colour !== null) {
             color=selectedObj[0].colour
          }
          data.forEach((_e) => {
            tagData.push(_e[x])
          })

          
          datasets.push( 
          {
          label: x,
          data: tagData,
          // hidden: hiddenYn,
          //spanGaps: true,
          backgroundColor: color,
          borderColor: color,
          pointBackgroundColor: this.point?color:color_trans,
          pointBorderColor: this.point?color:color_trans,
          borderWidth: 1.2,
          borderDash:[0, 0],
          pointHoverRadius: 3,
          pointHoverBackgroundColor: color,
          yAxisID: "y",
          pointRadius: 2,
          fill:false
        })
        
      });
          } catch (error) {
            console.log(error)
           }
          
      let finalObj = {};
      finalObj.labels = labels; //gán data cho trục X
      finalObj.datasets = datasets; //gán data cho chart để vẽ
      finalObj.labelsFunc = {
        label: function (tooltipItem, chart) {
          var datasetLabel =
            chart.datasets[tooltipItem.datasetIndex].label || "";
          return (
            datasetLabel + " : " + parseInt(tooltipItem.value).toLocaleString()
          );
        },
      };

      finalObj.title = "";
         finalObj.scales={
           x: {
            type: "time",
            time: {
              tooltipFormat: "dd-MM-yyyy HH:mm:ss",
              unit: this.xaxis,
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
             adapters: {
              date: {
                locale: vi,
              },
            },
          },
          y:{
              title: {
              display: false,
             // text: "Value",
            },
            position: "left",
             type: "linear",
          scaleLabel: {
            display: true,
            labelString: "",
            beginAtZero: true,
          },
            //min: 0,
            //max: 100,
            ticks: {
              stepSize: this.chartStepSize,
              callback: function (value, index, values) {
               return value.toLocaleString();
             },
            },
          }
        }
      // finalObj.xAxes = [
      //   {
      //     type: "time",
      //     autoSkip: false,
      //     time: {
      //       tooltipFormat: "DD/MM/YYYY HH:mm:ss",
      //       unit: this.xaxis,
      //       unitStepSize: 1,
      //       displayFormats: {
      //         millisecond: "MM-YYYY",
      //         second: "DD-MM-YYYY HH:mm:ss",
      //         minute: "DD-MM-YYYY HH:mm",
      //         hour: "DD-MM-YYYY HH",
      //         day: "DD-MM-YYYY",
      //         week: "MM-YYYY",
      //         month: "MM/YYYY",
      //         quarter: "MM-YYYY",
      //         year: "MM-YYYY",
      //       },
      //     },
      //     ticks: {
      //       autoSkip: false,
      //       maxRotation: 60,
      //       minRotation: 60,
      //     },
      //     scaleLabel: {
      //       display: true,
      //     },
      //   },
      // ];

      // finalObj.yAxes = [
      //   {
      //     display: true,
      //     position: "left",
      //     type: "linear",
      //     scaleLabel: {
      //       display: true,
      //       labelString: "",
      //       beginAtZero: true,
      //     },
      //     id: "y",
      //     ticks: {
      //        stepSize: this.chartStepSize ,
      //       precision: 0,
      //       callback: function (value, index, values) {
      //         return value.toLocaleString();
      //       },
      //     },
      //   },
        
      // ];
      this.reNewData = finalObj;
      this.data = { ...finalObj }; //bung lụa
    },
    onNew() {
      this.$refs.grdDetail01.Clear();
      this.$refs.grdDetail02.Clear();
      this.$refs.grdMapping01.Clear();
    },

    callBackEmployee(data) {
      this.empPK = data.PK;
      this.empName = data.FULL_NAME;
    },

    async getWorkProcess() {
      let workProcessData = await this._callProcedure(
        "GSF20_LG_SEL_WORK_PROCESS_01"
      );
      this.process_list = workProcessData;
      //  this.selected_process.unshift({ PK:'', TEXT:this.$t("select_all") });
      this.selected_process = workProcessData[0].PK;
      this.getLine(workProcessData[0].PK);
    },

    async getLine(process_pk) {
      let lineData = await this._callProcedure("GSF20_LG_SEL_LINE_BY_WP", [
        process_pk,
      ]);

      this.set_line_list = [...lineData];
      this.selected_set_line = this.set_line_list[0].PK;
      this.line_list = [...lineData];
      this.line_list.unshift({ PK: "", TEXT: this.$t("select_all") });
      this.selected_line = this.line_list[0].PK;
    },

    async getShift() {
      let shiftData = await this._callProcedure("GSF20_LG_SYS_SEL_WORKSHIFT");
      this.set_shift_list = [...shiftData];
      this.shift_list = shiftData;
      this.shift_list.unshift({ CODE: "", TEXT: this.$t("select_all") });
      this.selected_shift = shiftData[0].CODE;
    },

    async onCellClickMaster({ column, data, rowIndex, rowType }) {
      this.txtBuyerBoxBarcodePK = data.TLG_PRO_DAILY_INPUT_BARCODE_PK;
      this.onScanPallet("1");     
      this.masterDetail = {} 
    },

    onCellClickGridRight({ data }) {
      if(data) {
        this.masterDetail = _.pick(data, ["ITEM_BC", "LINE_NAME", "WORK_DT", "PROD_TIME"])
      }
    },


  }
};
</script>
<style >

</style>