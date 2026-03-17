<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
  <v-container fluid class="py-0 px-1" v-resize="onResize">
    <v-card>
     <v-row dense>

      <v-col :md="cols_left" :lg="cols_left">
      <v-row dense justify="space-between">
        <v-col cols="12">
          <v-card class="pa-1 py-0" outlined>
 
            <v-row dense class="px-2 py-1">
               <v-col lg="1"  cols="12">
                <BaseSelect
                  
                  item-value="PK"
                  item-text="TEXT"
                  :label="$t('work_proc')"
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
                ></BaseDatePicker>
              </v-col>
                <v-col lg="1" cols="12">
                <BaseDatePicker
                  null
                  v-model="work_date_to"
                  default                        
                  :label="$t('work_date_to')"
                  class="px-0"
                ></BaseDatePicker>
              </v-col>
              <v-col lg="1"  cols="12">
                <BaseSelect                        
                  item-value="CODE"
                  item-text="TEXT"
                  :label="$t('shift')"
                  :lstData="shift_list"
                  v-model="selected_shift"
                  disableSearch
                ></BaseSelect>
              </v-col>
               <v-col lg="1" cols="12">
                <BaseInput                      
                  :label="$t('item')"
                  v-model="item_name"
                />
              </v-col>
              <v-col lg="1" cols="12">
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
              <v-col lg="1" cols="12">
                <BaseInput                       
                  :label="$t('search_box_bc')"
                  v-model="box_bc_search"
                />
              </v-col>
              <v-col lg="1"  cols="12">                    
               <BaseTimePicker v-model="start_time_from" :label="$t('from_start_time')" />                  
              </v-col>
              <v-col lg="1"  cols="12">                    
               <BaseTimePicker v-model="start_time_to" :label="$t('to_start_time')" />                  
              </v-col>
              <v-col lg="1"  cols="12">
                <div class="d-flex flex-column justify-center">
                  <v-row justify="end">     
                    <BaseButton                       
                        icon_type="search"
                        :btn_text="$t('search')"
                        :disabled="false"
                        @onclick="onSearch"
                      />     
                  </v-row>
                </div>
              </v-col>     
            </v-row>
            <v-row dense class="px-2 py-1">
              <v-col lg="2"  cols="12">
                <v-row dense class="px-0 py-0">
                  <v-col lg="10"  cols="12">
                    <BaseSelect                            
                      item-value="PK"
                      item-text="TEXT"
                      :label="$t('line')"
                      :lstData="set_line_list"
                      v-model="selected_set_line"
                    ></BaseSelect>
                  </v-col>
                  
                  <v-col lg="2"  cols="12">
                    <v-row justify="begin"> 
                      <BaseButton icon_type="set" onlyIcon @onclick="onSetLine('LINE')" />
                    </v-row>
                  </v-col>
                </v-row>
              </v-col>
              <v-col lg="1"  cols="12">
                <v-row dense class="px-0 py-0">
                  <v-col lg="10"  cols="12">
                    <BaseDatePicker
                      v-model="set_work_date"
                      default                        
                      :label="$t('work_date')"
      
                    ></BaseDatePicker>                         
                  </v-col>
                  
                  <v-col lg="2"  cols="12">
                    <v-row justify="begin"> 
                      <BaseButton icon_type="set" onlyIcon @onclick="onSetLine('DATE')" />
                    </v-row>
                  </v-col>
                </v-row>
              </v-col>
              <v-col lg="1"  cols="12">
                <v-row dense class="px-0 py-0">
                  <v-col lg="10"  cols="12">                          
                    <BaseSelect                            
                      item-value="CODE"
                      item-text="TEXT"
                      :label="$t('shift')"
                      :lstData="set_shift_list"
                      v-model="selected_set_shift"
                    ></BaseSelect>    
                  </v-col>
                  
                  <v-col lg="2"  cols="12">
                    <v-row justify="begin"> 
                      <BaseButton icon_type="set" onlyIcon @onclick="onSetLine('SHIFT')" />
                    </v-row>
                  </v-col>
                </v-row>
              </v-col>

              <v-col lg="2"  cols="12">
                <v-row dense class="px-0 py-0">
                  <v-col lg="9"  cols="12">                          
                    <BaseInput                       
                      :label="$t('employee')"
                      v-model="set_emp_name"
                    />    
                  </v-col>
                  
                  <v-col lg="3"  cols="12">
                    <v-row justify="begin"> 
                      <BaseButton icon_type="find" onlyIcon @onclick="onPopEmp" />
                      <BaseButton icon_type="set" onlyIcon @onclick="onSetLine('EMP')" />
                    </v-row>
                  </v-col>
                </v-row>
              </v-col>

               <v-col lg="2"  cols="12">
                 <v-text-field
                  style="padding-top:0"
                     autofocus
                  ref="barcode"
                  :outlined="false"
                  :label="$t('scan_box_bc')"
                  v-model="box_bc"
                  @keypress.enter="onScan"
                /> 
                
              </v-col>
                                
              <v-col lg="4"  cols="12">
              <div class="d-flex flex-column justify-center">
               <v-row justify="end">     
                
                  <BaseButton                       
                    icon_type="new"
                    :btn_text="$t('new')"
                    :disabled="false"
                    @onclick="onNew"
                  />           
                  <BaseButton
                    icon_type="save"
                    :btn_text="$t('save')"
                    @onclick="onSave"
                  />
                  <BaseButton
                    icon_type="delete"
                    :btn_text="$t('delete')"
                    @onclick="onDelete"
                  />
                  <BaseButton  
                    icon_type="confirm"
                    :btn_text="$t('confirm')"
                    @onclick="onConfirm('CONFIRM')"
                    :disabled="this.isShowConfirm"
                  />
                  <BaseButton  
                    icon_type="cancel"
                    :btn_text="$t('cancel')"
                    @onclick="onConfirm('CANCEL')"
                    :disabled="this.isShowCancel"
                  />                                           
                </v-row>
               <v-row justify="end">     
                   <BaseButton                       
                      icon_type="view"
                      :btn_text="$t('view_defect')"
                      :disabled="false"
                      @onclick="onViewDefect"
                    />      
                    <BaseButton                       
                      icon_type="process"
                      :btn_text="$t('pallet_creation')"
                      :disabled="false"
                      @onclick="onPalletCreation"
                    />       
                  </v-row>
              </div>
              </v-col>
           
            </v-row>
            <v-row dense class="pa-0">
              <v-col lg="1" >
              <BaseInput
                :label="$t('chk_box')"
                v-model="txtCheckBox"
                number="0" 
                readonly
              />
            </v-col>
            <v-col lg="1" >
              <BaseInput
                :label="$t('chk_qty')"
                v-model="txtCheckQty"
                number="0" 
                readonly
              />             
            </v-col>
             <v-col lg="1" >
              <BaseInput
                :label="$t('good_qty')"
                v-model="txtGoodQty"
                number="0" 
                readonly
              />             
            </v-col>
            </v-row>
          
          </v-card>
        </v-col>
      </v-row>
      <v-row dense align="stretch" justify="space-between" >
        <v-col cols="12" >
          <v-card outlined :height="masterContainerHeight">
           
              <BaseGridView
                ref="grdProcResultEntry"
                :header="grdHeader"
                sel_procedure="MES_SEL_MEPD030_01_NOCACHE"
                :multiselect="true"
                :headertype="1"
                :columnsresize="false"
                :showaggregates="true" :showstatusbar="true"
                selectionmode="checkbox"
                :autocheckbox="false" :fixselectionmode="'checkbox'"
                @onSelectionDataChanged="onSelectedChanged"  
                @cellClick="onCellClick"     
                @cellDblClick="onCellDblClick"  
                @setDataSource="onAfterLoad"       
                :autoresize="false"
                :label-right="defect_label"
                :filter_paras="[this.selected_process, this.selected_line,this.work_date,this.work_date_to,this.selected_shift,this.item_name,this.mold_id,this.have_result,this.selected_status, this.box_bc_search, this.start_time_from, this.start_time_to,'' ]"
                :height="gridHeight"
                 upd_procedure="MES_UPD_MEPD030_01_V2"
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
                'CAVITY_CODE',
                'TLG_IT_ITEM_PK',
                'TLG_PB_WORK_PROCESS_PK',                
                'TLG_PB_LINE_PK',
                'TLG_ROUTING_ITEM_D_PK',
                'P_TLG_ROUTING_WI_PK',
                'PARENT_PK',
                'THR_EMP_PK_03',
                'EMP_ID',
                'EMP_NAME'
              ]"
              />
          
          </v-card>
        </v-col>
      </v-row>
      </v-col>

       <v-col :md="cols_right" :lg="cols_right" class="clsRight">
            <v-row dense justify="space-between">
          <v-col cols="12">
          <v-card outlined>
            <v-container fluid>
              <div class="d-flex flex-column justify-center">
                <v-container fluid class="">
                   <v-row dense>


                <v-col cols="1" align="left">
              <v-btn class="ma-1" icon tile color="success" @click="onHideRight" :disabled="isProcessing" >
                <v-icon>{{ this.isShowRight == true ? 'mdi-arrow-left-thick' : 'mdi-arrow-right-thick' }} </v-icon>
              </v-btn>
                </v-col>
            <v-col cols="11" align="right">
              <v-row dense align="stretch" justify="end">
                  <BaseInput
                        ref=""
                        :outlined="false"
                        :label="$t('defect')"
                        v-model="defect"
                     
                      />
                  <BaseButton
                    btn_type="icon"
                    icon_type="save"
                    :btn_text="$t('save')"
                    @onclick="onSaveDefect"
                  />
                  <BaseButton
                    btn_type="icon"
                    icon_type="search"
                    :btn_text="$t('search')"
                    :disabled="false"
                    @onclick="onSearchDefect"
                  />
                  <BaseButton
                    btn_type="icon"
                    icon_type="delete"
                    :btn_text="$t('delete')"
                    :disabled="false"
                    @onclick="onDeleteDefect"
                  />
                   </v-row>
              </v-col>
                   </v-row>
                   </v-container>
                   </div>
                   </v-container>
                   </v-card>
                   </v-col>
                </v-row>
               
         <v-row dense align="stretch" justify="space-between">
           <v-col cols="12">
          <v-card outlined :height="masterContainerHeight">
              <BaseGridView
                ref="grdDefectList"
                :header="grdHeader2"
                sel_procedure="MES_SEL_MEPD030_02"
                :multiselect="true"
                :headertype="1"
                :filter_paras="[this.pk,this.defect]"
                :height="gridHeight"
                 upd_procedure="MES_UPD_MEPD030_02"
              :editable="true"
              :update_paras="[
              'PK',
              'TLG_PRO_DAILY_INPUT_BARCODE_PK',
              'TLG_QC_DEFECT_PK',
              'DEFECT_ID',
              'DEFECT_NAME',
              'REWORK_QTY',
              'DISCARD_QTY',
              'WORK_QTY',
              'REF_REWORK_QTY',
              'CHARGER',
              'FULL_NAME',
              'WORK_TIME',
              'NOTE ',
              ]"
              />
          </v-card></v-col>
      
        
         
      
      </v-row>
      </v-col>
     </v-row>
     
    </v-card>

    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <getresultdialog ref="refGetResultDialog" @callBackData="callBackGetResult"  />
    <employee-dialog ref="refEmployeeDialog" @callBackData="callBackMapEmp"></employee-dialog>   
    <palletCreationDialog ref="refPalletCreationDialog" @callBackData="onSearch2"  />
      <viewDefectDialog ref="refViewDefectDialog" />
    
  </v-container>
    
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
import moment from "moment";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import getresultdialog from  '@/pages/me/pd/mepd030_pop01_v2';
import palletCreationDialog from  '@/pages/me/pd/mepd031_pop02';
import EmployeeDialog from "@/components/dialog/EmployeeDialog";
import viewDefectDialog from  '@/pages/me/pd/mepd030_pop04';
export default {
  /*############### DEFAULT #######################*/
  layout: "default",
  middleware: "user",
  /*############### components ####################*/
  components: {
    ConfirmDialog,
    AlertDialog,
    getresultdialog,
    palletCreationDialog,
    EmployeeDialog,
    viewDefectDialog
  },
  /*############### data ##########################*/
  data: () => ({
    process_list: null,
    selected_process: null,
    line_list: null,        
    selected_line: null,
    shift_list: null,
    selected_shift: null,
    work_date: null,
    work_date_to:null,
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

    set_line_list: null,
    selected_set_line: '',
    set_shift_list: null,
    selected_set_shift: '',
    set_work_date: null,
    
    set_emp_pk: '',
    set_emp_id: '',
    set_emp_name: '',

     timeout: null,
     debouncedInput: '',

    isShowRight:false,
    cols_right:0,
    cols_left:12,

    isScanYN: 0,
    lstScanBC: '',

    l_wp_casting_pk: 55,

    defect_label: "dsdfsd",
    txtCheckBox: 0,
    txtCheckQty: 0,
    txtGoodQty:0,

    isShowConfirm: false,
    isShowCancel: false,

    l_wp_trimming_pk: 54,
    l_isVisible_bal_col: true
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
      this.getLine(param);
      this.$refs.grdProcResultEntry.onClear();
      this.lstScanBC = '';
     
      this.l_isVisible_bal_col = (param == this.l_wp_trimming_pk);
      
    },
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
          field: "LINE_ID", width: 50,title: this.$t("line_id"),alignment: "left",type: "text", pinned: true
        },
        {
          field: "WORK_DT", width: 110,title: this.$t("work_date"),alignment: "center",type: "date", pinned: true, allowEditing: true,
        },
        {
          field: "WORK_SHIFT", width: 70,title: this.$t("work_shift"),alignment: "center",type: "text", pinned: true, allowEditing: true,
           lookup: { dataSource: this.set_shift_list, displayExpr:'TEXT', valueExpr: 'CODE' } 
        },
        {
          field: "ITEM_CODE", width: 100,title: this.$t("item_code"),alignment: "left",type: "text", pinned: true
        },
        {
          field: "ITEM_NAME", width: 120,title: this.$t("item_name"),alignment: "left",type: "text", pinned: true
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
          field: "EMP_NAME", width: 140,title: this.$t("emp_name"),alignment: "left",type: "text",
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
          field: "NG_QTY", width: 100,title: this.$t("defect_qty"),alignment: "left",type: "number",allowEditing: false , summaryType:'sum'
        },
        {
          field: "CASTING_GOOD_QTY", width: 100,title: this.$t("casting_qty"),alignment: "left",type: "number",allowEditing: false , summaryType:'sum', visible: this.l_isVisible_bal_col
        },
        {
          field: "BAL_QTY", width: 100,title: this.$t("diff_qty"),alignment: "left",type: "number",allowEditing: false , summaryType:'sum', visible: this.l_isVisible_bal_col
        },
        {
          field: "BAL_RATE", width: 100,title: this.$t("diff_rate"),alignment: "left",type: "number", formatFloat: 1, allowEditing: false, visible: this.l_isVisible_bal_col 
        },
        {
          field: "STATUS", width: 150,title: this.$t("status"),alignment: "left",visible:  false
        },
       
        {
          field: "STATUS_NM", width: 100,title: this.$t("status"),alignment: "center",allowEditing: false,
        },
         {
          field: "ITEM_BC", width: 120,title: this.$t("pallet_id"),alignment: "left",visible: true 
        },
        {
          field: "MOD_BY", width: 180,title: this.$t("mod_by"),alignment: "left",visible: true 
        },
        {
          field: "TLG_IT_ITEM_PK", width: 150,title: this.$t("pk"),alignment: "left",type: "number",visible: false 
        },
        {
          field: "TLG_PB_WORK_PROCESS_PK", width: 150,title: this.$t("pk"),alignment: "left",type: "number",visible: false 
        },
        {
          field: "TLG_PB_LINE_PK", width: 150,title: this.$t("pk"),alignment: "left",type: "number",visible: false 
        },
        {
          field: "TLG_ROUTING_ITEM_D_PK", width: 150,title: this.$t("pk"),alignment: "left",type: "number",visible: false 
        },
        {
          field: "P_TLG_ROUTING_WI_PK", width: 150,title: this.$t("pk"),alignment: "left",type: "number",visible: false 
        },
        
        {
          field: "PARENT_PK", width: 150,title: this.$t("pk"),alignment: "left",type: "number",visible: false 
        },      
        {
          field: "THR_EMP_PK_03", width: 150,title: this.$t("pk"),alignment: "left",type: "number",visible: false 
        },
        {
          field: "POP_CASTING_YN", width: 150,title: this.$t("pop_casting_yn"),alignment: "left",type: "text",visible: true 
        },
        {
          field: "PROD_INCOME_NO", width: 150,title: this.$t("prod_income_no"),alignment: "left",type: "text",visible: true 
        },
        {
          field: "STOCK_OUT_NO", width: 150,title: this.$t("stock_out_no_pre_wp"),alignment: "left",type: "text",visible: true 
        },
        {
          field: "FORM_SCAN", width: 150,title: this.$t("form_scan"),alignment: "left",type: "text",visible: true 
        }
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
       onSelectedChanged(e) {
        let chkQty = 0;
        let goodQty = 0;
        for(let i in e)
        {
          chkQty += e[i].BARCODE_QTY;
          goodQty +=e[i].GOOD_QTY

        }
        this.txtGoodQty=goodQty
        this.txtCheckQty = chkQty;
        this.txtCheckBox = e.length;
    },
    onViewDefect(){
        // this.$refs.refPalletCreationDialog.palletPKP = null;
        // this.$refs.refPalletCreationDialog.workProcessList = this.process_list;
        // this.$refs.refPalletCreationDialog.workProcess = this.selected_process;
        let strPK = "";
        var arrRowSelected =  this.$refs.grdProcResultEntry.getDataSource();
        for(var i = 0; i < arrRowSelected.length; i++){
          if (Number(arrRowSelected[i].NG_QTY) > 0 )
          {
            strPK += arrRowSelected[i].PK + (i<(arrRowSelected.length-1) ? "/" : "");
          }          
        }
        if (this._hasValue(strPK))
        {
          this.$refs.refViewDefectDialog.lstPK = strPK;        
          this.$refs.refViewDefectDialog.dialogIsShow = true;
        }
        
      },
    onAfterLoad()
    {
      //this.defect_label = this.$refs.grdProcResultEntry.getDataSource().length;
      let dataSource = this.$refs.grdProcResultEntry.getDataSource();
      let defect_rows = 0;
      for (let i = 0; i < dataSource.length; i++)
      {
        if ( Number(dataSource[i].NG_QTY) > 0)
        {
          defect_rows = defect_rows + 1;
        }
      }
      this.defect_label = 'Defects: ' + defect_rows + '   ';
    },
    
    callBackMapEmp(objData) {        
     //console.log(objData)
      this.set_emp_pk=objData.PK;
      this.set_emp_name=objData.FULL_NAME;      
      this.set_emp_id=objData.EMP_ID;
    },  
    onPopEmp(){
      this.$refs.refEmployeeDialog.dialogIsShow = true;                  
    },

    onSetLine(obj) {      
      if (obj == 'LINE')
      {
        let arrIdx = this.set_line_list.findIndex( e => e.PK == this.selected_set_line );                                         
        let line_id = this.set_line_list[arrIdx]["TEXT"];                                                                      
        
        this.$refs.grdProcResultEntry.onSet("TLG_PB_LINE_PK",this.selected_set_line );
        this.$refs.grdProcResultEntry.onSet("LINE_ID",line_id);
      }
      else if (obj == 'DATE')
      {
        this.$refs.grdProcResultEntry.onSet("WORK_DT",this.set_work_date );
      }
      else if (obj == 'SHIFT')
      {
        this.$refs.grdProcResultEntry.onSet("WORK_SHIFT",this.selected_set_shift );
      }
      else if (obj == 'EMP')
      {
        this.$refs.grdProcResultEntry.onSet("THR_EMP_PK_03",this.set_emp_pk );
        this.$refs.grdProcResultEntry.onSet("EMP_NAME",this.set_emp_name );
      }
      
    }, 

    cellChanged(args, rowData) {
    },
   
    async onSaveDefect(){
      this.$refs.grdDefectList.saveData();
    },
    async onDeleteDefect(){
      this.$refs.grdDefectList.onDelete();
    },
    async onSearchDefect(){
      this.$refs.grdDefectList.loadData(); 
    },
    async onCellClick({ column, data, rowIndex, rowType }) {
      
      this.pk=data.PK
      if (column.datafield == "NG_QTY")
      {
        this.onShowRight();
        this.$refs.grdDefectList.loadData();
      }
      
    },
    async onCellDblClick({ column, data, rowIndex, rowType }) {
      if (column.datafield == "ITEM_BC") {
        if(data.TLG_PA_PACKAGES_PK){
          this.$refs.refPalletCreationDialog.palletPKP = data.TLG_PA_PACKAGES_PK;
          this.$refs.refPalletCreationDialog.palletNo = data.ITEM_BC;
          this.$refs.refPalletCreationDialog.workProcessList = this.process_list;
          this.$refs.refPalletCreationDialog.workProcess = this.selected_process;
          this.$refs.refPalletCreationDialog.workDate = this.work_date;
          this.$refs.refPalletCreationDialog.dialogIsShow = true;
        }
      }
    },
    
    async onSearch(){
      this.isScanYN = 0;       
      this.lstScanBC = '',
      this.$refs.grdProcResultEntry.loadData();     

    },

    async onSearch2(){
      this.isScanYN = 0;       
      this.$refs.grdProcResultEntry.loadData();     

    },
   
    async onNew()
    {              
            // this.$refs.refViewRIDialog.P_MASTER_PK = this.modelMaster.PK;    
            // this.$refs.refViewRIDialog.isApprove = (this.modelMaster.STATUS == 3) ;         
            this.$refs.refGetResultDialog.selected_process = this.selected_process; 
            this.$refs.refGetResultDialog.selected_cur_process = this.selected_process; 
            
            this.$refs.refGetResultDialog.work_date = this.work_date; 
            this.$refs.refGetResultDialog.dialogIsShow = true;  
             
    },
    callBackGetResult(objData) {
      if (objData) {
        let arrIdx = this.set_line_list.findIndex( e => e.PK == this.selected_set_line );                                         
        let line_id = this.set_line_list[arrIdx]["TEXT"]; 
        objData.forEach((item) => {
            let insertRow = item;  
            if (this.selected_process != this.l_wp_casting_pk)                       
            {
              insertRow.PK = '';
              insertRow.TLG_PB_WORK_PROCESS_PK = this.selected_process;
              insertRow.TLG_PB_LINE_PK = this.selected_set_line;
              insertRow.LINE_ID = line_id;
              insertRow.NG_QTY = 0;

              this.$refs.grdProcResultEntry.onAdd(insertRow);          
            }
            else
            {
              this.$refs.grdProcResultEntry.addRowStruct(insertRow);          
            }
            
        });
      }
    },

    async onSave() {
      let requireCol = ["BARCODE_NO","PK"];
      let validate = this.$refs.grdProcResultEntry.onCheckValid(requireCol);
      if (validate) { 
        this.$refs.grdProcResultEntry.saveData();
      } 
    },

    async onDelete() {     
      this.$refs.grdProcResultEntry.onDelete();
    },
    
    async onConfirm(p_action)
    {

      let selectedData = this.$refs.grdProcResultEntry.onSelectedData();
      if (selectedData)
      {

        if (p_action == "CONFIRM")
        {
          this.isShowConfirm = true;
        }
        else if (p_action == "CANCEL")
        {
          this.isShowCancel = true;
        }

        let pks = selectedData.map(q => {
          return q["PK"];
        }).join('/');
      
        const dso = {
          type: "process",
          updpro: "MES_PRO_MEPD030_01_V2",
          para: [p_action,pks],
        };
        let row = await this._dsoCall(dso, 'confirm', false);
        if (row) {
          this.showNotification("success","Information", this.$t(row[0].RTN_MESS));
          this.$refs.grdProcResultEntry.loadData();
          if (p_action == "CONFIRM")
          {
            this.isShowConfirm = false;
          }
          else if (p_action == "CANCEL")
          {
            this.isShowCancel = false;
          }        
        }
        else
        {
           if (p_action == "CONFIRM")
          {
            this.isShowConfirm = false;
          }
          else if (p_action == "CANCEL")
          {
            this.isShowCancel = false;
          }     
        }
      }
    },
//70679-CI 2180 V 02-5-001
    
      async onScan(event){
    // event.preventDefault()
       //console.log("onscan")
       if(this.box_bc!="" && this.box_bc!=null){
          //let hh=new Date().getHours();
          //let mm=new Date().getMinutes();
          if (!this._hasValue(this.lstScanBC))
          {
            this.lstScanBC = this.box_bc;
          }
          else
          {
            this.lstScanBC =  this.lstScanBC + '/' + this.box_bc;
          }
          this.onConfirmBC(this.box_bc);
          // let result = await this._callProcedure("MES_UPD_MEPD030_BARCODE_SCAN",[this.box_bc,this.selected_process,this.selected_set_line, this.work_date, this.lstScanBC]);
          // //this.onSearch()
          // if(result)
          // {
          //   if (this.isScanYN == 0)
          //   {
          //     this.isScanYN = 1;
          //     this.$refs.grdProcResultEntry.onClear();
          //   }    
                            
          //   console.log('a',result);
          //   //this.$refs.grdProcResultEntry.onAdd(result[0]);               
          //   this.$refs.grdProcResultEntry.setDataSource(result);
          // }
          
          // this.box_bc=null;
          // this.$refs.barcode.focus();
        }
     
      },

      async onConfirmBC(barcode)
      {
     
    
      
        const dso = {
          type: "process",
          updpro: "MES_UPD_MEPD030_BARCODE_SCAN_V2",
          para: [barcode,this.selected_process,this.selected_set_line, this.set_work_date, this.selected_set_shift, this.set_emp_pk, this.lstScanBC,'N'],
        };

        let result = await this._dsoCall(dso, 'confirm', false, true);
        if (result) {
            if (this.isScanYN == 0)
            {
              this.isScanYN = 1;
              this.$refs.grdProcResultEntry.onClear();
            }   
            this.$refs.grdProcResultEntry.setDataSource(result);
          
        }
        
        
        this.box_bc=null;
        this.$refs.barcode.focus();
      },

      onPalletCreation(){
        this.$refs.refPalletCreationDialog.palletPKP = null;
        this.$refs.refPalletCreationDialog.workProcessList = this.process_list;
        this.$refs.refPalletCreationDialog.workProcess = this.selected_process;
        this.$refs.refPalletCreationDialog.workDate = this.work_date;
        this.$refs.refPalletCreationDialog.dialogIsShow = true;
      },

        async getWorkProcess(){
           let workProcessData = await this._callProcedure("GSF20_LG_SEL_WORK_PROCESS_01");
           this.process_list=workProcessData
         //  this.selected_process.unshift({ PK:'', TEXT:this.$t("select_all") });
           this.selected_process=workProcessData[0].PK 
           this.getLine(workProcessData[0].PK)
        },
        async getLine(process_pk){
           let lineData = await this._callProcedure("GSF20_LG_SEL_LINE_BY_WP",[process_pk]);
           
           this.set_line_list=[...lineData];
           this.selected_set_line=this.set_line_list[0].PK;
           this.line_list=[...lineData];
           this.line_list.unshift({ PK:'', TEXT:this.$t("select_all") });
           this.selected_line=this.line_list[0].PK;
           
        },
          async getShift(){
           let shiftData = await this._callProcedure("GSF20_LG_SYS_SEL_WORKSHIFT");         
           this.set_shift_list=[...shiftData];
           this.shift_list=shiftData;
           this.shift_list.unshift({ CODE:'', TEXT:this.$t("select_all") });
           this.selected_shift=shiftData[0].CODE;
       
          
        },
          onShowRight()    
          { 
              $(".clsRight").show()    
              if(this.windowWidth >1919) {
                  this.cols_left = 9
                  this.cols_right = 3
              //      this.$nextTick(()=>{
              // this.$refs.grdProcResultEntry.resizeColumns()
              // })
              }
              else
              {
                this.cols_left = 8
                this.cols_right = 4
              //    this.$nextTick(()=>{
              // this.$refs.grdProcResultEntry.resizeColumns()
              // })
              }},
           onHideRight(){
              $(".clsRight").hide()    
              
              this.cols_left = 12
              // this.$nextTick(()=>{
              // this.$refs.grdProcResultEntry.resizeColumns()
              // })
              
           
           }   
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