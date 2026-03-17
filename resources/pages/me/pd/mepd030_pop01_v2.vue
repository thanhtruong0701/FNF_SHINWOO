<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
  <v-container fluid class="py-0 px-1" v-resize="onResize">
    <v-dialog id="get_box_result" max-width="1500" v-model="dialogIsShow"> 
      <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('get_box_result') }}
         <v-spacer></v-spacer>
         <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
        <v-card-text class="pa-0">
          <v-container>   
        
            <v-row dense>

              <v-col :md="cols_left" :lg="cols_left">
              <v-row dense justify="space-between">
                <v-col cols="12">
                  <v-card class="pa-1 py-0" outlined>
        
                          <v-row dense class="px-2 py-1">
                            <v-col lg="2"  cols="12">
                              <BaseSelect
                                
                                item-value="PK"
                                item-text="TEXT"
                                :label="$t('pre_work_proc')"
                                :lstData="process_list"
                                v-model="selected_process"                                
                              ></BaseSelect>
                            </v-col>
                            <v-col lg="1"  cols="12">
                              <BaseSelect
                                
                                item-value="PK"
                                item-text="TEXT"
                                :label="$t('line')"
                                :lstData="line_list"
                                v-model="selected_line"
                              ></BaseSelect>
                            </v-col>
                            <v-col lg="1" cols="12">
                              <BaseDatePicker
                                null
                                v-model="work_date"
                                default                        
                                :label="$t('work_date')"
                                class="px-0"
                                readonly
                              ></BaseDatePicker>
                            </v-col>
                            <v-col lg="1"  cols="12">
                              <BaseSelect                        
                                item-value="CODE"
                                item-text="TEXT"
                                :label="$t('shift')"
                                :lstData="shift_list"
                                v-model="selected_shift"
                              ></BaseSelect>
                            </v-col>
                            <v-col lg="2" cols="12">
                              <BaseInput                      
                                :label="$t('item')"
                                v-model="item_name"
                              />
                            </v-col>
                            <v-col lg="2" cols="12">
                              <BaseInput                       
                                :label="$t('mold_id')"
                                v-model="mold_id"
                              />
                            </v-col>
                            
                            <v-col lg="1"  cols="12">                
                              <BaseSelect                        
                                item-value="PK"
                                item-text="TEXT"
                                :label="$t('status')"
                                :lstData="status_list"
                                v-model="selected_status"
                              ></BaseSelect>
                            </v-col>
                            <v-col lg="2" cols="12">
                              <BaseInput                       
                                :label="$t('search_box_bc')"
                                v-model="box_bc_search"
                              />
                            </v-col>
                           
                          </v-row>
                          <v-row dense class="px-2 py-1">
                            <v-col lg="2"  cols="12">
                              <BaseSelect
                                
                                item-value="PK"
                                item-text="TEXT"
                                :label="$t('pre_work_proc')"
                                :lstData="process_list"
                                v-model="selected_cur_process"
                                readonly
                              ></BaseSelect>
                            </v-col>                                      
                            <v-col lg="10"  cols="12">
                              <div class="d-flex flex-column justify-center">
                              <v-row justify="end">     
                                <BaseButton                       
                                    icon_type="search"
                                    :btn_text="$t('search')"
                                    :disabled="false"
                                    @onclick="onSearch"
                                  />     
                                  <BaseButton                       
                                    icon_type="select"
                                    :btn_text="$t('select')"
                                    :disabled="false"
                                    @onclick="onSelectData"
                                  />                                                      
                                  </v-row>
                      
                              </div>
                            </v-col>
                          </v-row>
                      
                  </v-card>
                </v-col>
              </v-row>
              <v-row dense align="stretch" justify="space-between" >
                <v-col cols="12" >
                  <v-card outlined :height="masterContainerHeight">
                  
                      <BaseGridView
                        ref="grdProcResultDialog"
                        :header="grdHeader"
                        sel_procedure="MES_SEL_MEPD030_POP01_01_V2_NOCACHE"
                        :multiselect="true"
                        :headertype="1"
                        :showaggregates="true" :showstatusbar="true"
                        selectionmode="checkbox"
                        :autocheckbox="false" :fixselectionmode="'checkbox'"                       
                        :filter_paras="[this.selected_cur_process, this.selected_process,  this.selected_line,this.work_date,this.selected_shift,this.item_name,this.mold_id,this.have_result,this.selected_status, this.box_bc_search ]"
                        :height="gridHeight"
                        upd_procedure="MES_UPD_MEPD030_01"
                      :editable="true"
                      :update_paras="[
                        'PK',
                        'LINE_NAME',
                        'WORK_DT',
                        'WORK_SHIFT',
                        'ITEM_CODE',
                        'MOLD_NAME',
                        'TLG_MA_MOLD_CAVITY_PK',
                        'WI_QTY',
                        'BARCODE_NO',
                        'HHMM_FROM',
                        'HHMM_TO',
                        'BARCODE_QTY',
                        'PROD_QTY',
                        'GOOD_QTY',
                        'NG_QTY',
                      ]"
                      />
                  
                  </v-card>
                </v-col>
              </v-row>
              </v-col>

            </v-row>
          </v-container>   
        </v-card-text>
      </v-card>  
    </v-dialog>       

  </v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
import moment from "moment";
export default {
  /*############### DEFAULT #######################*/
  layout: "default",
  middleware: "user",
  /*############### components ####################*/
  components: {},
  /*############### data ##########################*/
  data: () => ({
    dialogIsShow: false,

    process_list: null,
    selected_process: null,
    selected_cur_process: null,
    line_list: null,
    selected_line: null,
    shift_list: null,
    selected_shift: null,
    work_date: null,
    item_name: null,
    mold_id: null,
    box_bc: null,
    pk:null,
    defect:null,
    have_result:"N",
    selected_status: null,
    status_list: null,

    box_bc_search: null,
    start_time_from: null,
    start_time_to: null,

     timeout: null,
     debouncedInput: '',

    isShowRight:false,
    cols_right:0,
    cols_left:12,

    isScanYN: 0,
    lstScanBC: '',

  }),
  /*############### created #######################*/
  created() {
     
      this.getWorkProcess();
      this.getShift();
      this.status_list = [{PK: "", TEXT: this.$t('all')}, {PK: "1", TEXT: this.$t('save')}, {PK: "3", TEXT: this.$t('confirm')}, {PK: "4", TEXT: this.$t('prod_in')}, {PK: "2", TEXT: this.$t('cancel')}]
  },
  /*############### watch ######################*/
  watch: {
    selected_process(param){
      this.getLine(param)
    },
    dialogIsShow(val)
    {
      if(!val)
      {   
        this.$refs.grdProcResultDialog.onClear();     
      }
    }
  //   box_bc(val){
  //          if (this.timeout) 
  //   clearTimeout(this.timeout); 

  // this.timeout = setTimeout(() => {
  //      this.onScan()
  // }, 1000); // delay

     
  //    }
  },
  /*############### computed ######################*/
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    
    gridHeight() {
      return this.formContainerHeight * 0.75;
    },
    masterContainerHeight() {
      return this.formContainerHeight * 0.75;
    },

    grdHeader() {
     // PK,LINE_NAME,WORK_SHIFT,ITEM_CODE,MOLD_NAME,TLG_MA_MOLD_CAVITY_PK,WI_QTY,BARCODE_NO,HHMM_FROM,HHMM_TO,PROD_QTY,GOOD_QTY,NG_QTY
      return [
         {
          field: "PK", width: 150,title: this.$t("pk"),alignment: "left",type: "number",visible: false 
        },
        {
          field: "LINE_ID", width: 50,title: this.$t("line_id"),alignment: "left",type: "text",
        },
        {
          field: "WORK_DT", width: 110,title: this.$t("work_date"),alignment: "center",type: "text",
        },
        {
          field: "WORK_SHIFT", width: 50,title: this.$t("work_shift"),alignment: "center",type: "text",
        },
        {
          field: "ITEM_CODE", width: 100,title: this.$t("item_code"),alignment: "left",type: "text",
        },
        {
          field: "ITEM_NAME", width: 120,title: this.$t("item_name"),alignment: "left",type: "text",
        },
        {
          field: "MOLD_CODE", width: 100,title: this.$t("mold_id"),alignment: "left",type: "text",
        },
        {
          field: "CAVITY_CODE", width: 60,title: this.$t("cav_code"),alignment: "left",type: "text",
        },
        {
          field: "WI_QTY", width: 60,title: this.$t("wi_qty"),alignment: "left",type: "number",
        },
        {
          field: "BARCODE_NO", width: 160,title: this.$t("barcode_no"),alignment: "left",type: "text",
        },
        {
          field: "HHMM_FROM", width: 80,title: this.$t("start_time"),alignment: "center",type: "time",cellclassname : () => { return "sum2";},allowEditing: true,
        },
        {
          field: "HHMM_TO", width: 80,title: this.$t("end_time"),alignment: "center",type: "time",cellclassname : () => { return "sum3";},allowEditing: true,
        },
        {
          field: "BARCODE_QTY", width: 100,title: this.$t("qty_per_box"),alignment: "left",type: "number", summaryType:'sum'
        },
        {
          field: "PROD_QTY", width: 100,title: this.$t("production_qty"),alignment: "left",type: "number",allowEditing: true , summaryType:'sum'
        },
        {
          field: "GOOD_QTY", width: 100,title: this.$t("good_qty"),alignment: "left",type: "number",allowEditing: true , summaryType:'sum'
        },
        {
          field: "NG_QTY", width: 100,title: this.$t("defect_qty"),alignment: "left",type: "number",allowEditing: true , summaryType:'sum'
        },
        {
          field: "STATUS", width: 150,title: this.$t("status"),alignment: "left",visible: false 
        },
        {
          field: "STATUS_NM", width: 100,title: this.$t("status"),alignment: "center",allowEditing: false,
        },
      ];
    },
    grdHeader2(){
     return[
      {field: "TLG_PRO_DAILY_INPUT_BARCODE_PK", width: 50,title: "tlg_pro_daily_input_barcode_pk",alignment: "left",type: "text",visible: false},
      {field: "DEFECT_ID", width: 100,title: this.$t("defect_id"),alignment: "left",type: "text",visible: true},
      {field: "DEFECT_NAME", width: 200,title: this.$t("defect_name"),alignment: "left",type: "text",visible: true},
      {field: "DISCARD_QTY", width: 50,title: this.$t("discard_qty"),alignment: "left",type: "number",visible: true,allowEditing: true,},
      {field: "REWORK_QTY", width: 50,title: this.$t("rework_qty"),alignment: "left",type: "number",visible: true,allowEditing: true,},
      {field: "REF_REWORK_QTY", width: 50,title: this.$t("ref_rework_qty"),alignment: "left",type: "number",visible: true,allowEditing: true,},
      {field: "FULL_NAME", width: 50,title: this.$t("full_name"),alignment: "right",type: "text",visible: true},
      {field: "NOTE ", width: 80,title: this.$t("note"),alignment: "right",type: "text",visible: true,allowEditing: true,},
      {field: "PK", width: 80,title: this.$t("pk"),alignment: "right",type: "text",visible: false},
      {field: "TLG_QC_DEFECT_PK", width: 80,title: this.$t("tlg_qc_defect_pk"),alignment: "right",type: "text",visible: false},
      {field: "WORK_QTY", width: 80,title: this.$t("work_qty"),alignment: "left",type: "number",visible: true},
      {field: "WORK_TIME", width: 80,title: this.$t("work_time"),alignment: "left",type: "number",visible: true},
      {field: "CHARGER", width: 80,title: this.$t("charger"),alignment: "right",type: "text",visible: true},
     ]
    },
  },
  /*############### mounted #######################*/
  mounted() {
    $(".clsRight").hide()   
  },

  /*############### methods #######################*/
  methods: {
      cellChanged(args, rowData) {
    },
   
   
    async onCellClick({ column, data, rowIndex, rowType }) {
      
      this.pk=data.PK
      if (column.datafield == "NG_QTY")
      {
        this.onShowRight();
        this.$refs.grdDefectList.loadData();
      }
      
    },
    onSearch(){     
      this.$refs.grdProcResultDialog.loadData();     
    },
       
    onSelectData()
    {     
      let selectedData = this.$refs.grdProcResultDialog.onSelectedData();
      this.callBackData(selectedData);
    },

    callBackData(_data) {
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
    },

    async getWorkProcess(){
        let workProcessData = await this._callProcedure("GSF20_LG_SEL_WORK_PROCESS_01");
        this.process_list=workProcessData
        this.process_list.unshift({ PK:'', TEXT:this.$t("select_all") });
        this.selected_process=workProcessData[0].PK 
        this.getLine(workProcessData[0].PK)
    },
    async getLine(process_pk){
        let lineData = await this._callProcedure("GSF20_LG_SEL_LINE_BY_WP",[process_pk]);
        
        this.line_list=lineData
        this.line_list.unshift({ PK:'', TEXT:this.$t("select_all") });
        this.selected_line=lineData[0].PK
    },
      async getShift(){
        let shiftData = await this._callProcedure("GSF20_LG_SYS_SEL_WORKSHIFT");         
        this.shift_list=shiftData
        this.shift_list.unshift({ CODE:'', TEXT:this.$t("select_all") });
        this.selected_shift=shiftData[0].CODE
    
      
    },
         
  },
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
<style> 
.sum1 {
    background-color: #f8ed52 !important;
}

.sum2 {
    background-color: #52f8ea70 !important;
}

.sum3 {
    background-color: #7AA0FF !important;
}
.sum4 {
    background-color: #ff7a908e !important;
}
</style>