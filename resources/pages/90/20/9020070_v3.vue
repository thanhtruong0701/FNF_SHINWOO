<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
   
    <BaseTabs>
      <BaseTab :name="$t('tab_daily')">
            <v-row align="center" justify="space-between" class="pt-1">
              <v-col md="2" class="pt-0">
                <BaseSelect
                  :label="$t('week')"
                  v-model="dtWeek"
                  :lstData="dataList.lstWeek00"
                  item-text="TEXT"
                  item-value="PK"                   
                />                
              </v-col>             
              <v-col cols="2" class="pt-0">              
                <BaseDatePicker v-model="dtYear" year default :label="$t('year')"></BaseDatePicker>                                       
              </v-col> 
              <v-col md="2" class="pt-0">                   
                  <BaseSelect
                    :label="$t('ccy_convert')"
                    v-model="lstCCY1"
                    :lstData="dataList.lstCCY"
                    item-text="NAME"
                    item-value="CODE"                   
                  />     
              </v-col>                 
              <v-col cols="1" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(1)"/>
                </v-row>
              </v-col>
              
              <v-col cols="5" class="pt-0">
                
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail11" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.3" 
                    :header="dataList.headerGrid11" 
                    sel_procedure="LG_SEL_9020070_v3_01_1" 
                    :filter_paras="[  dtYear,
                                      dtWeek                                  
                                  ]"  
                    @onRowPrepared = "onRowPreparedGrid11"
                    />                     
                </v-col>             
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail12" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.3" 
                    :header="dataList.headerGrid12" 
                    sel_procedure="LG_SEL_9020070_v3_01_2" 
                    @onRowPrepared = "onRowPreparedGrid12"
                    :filter_paras="[
                                      dtYear,
                                      dtWeek,
                                      lstCCY1                                      
                                  ]"                      
                    />                     
                </v-col>             
            </v-row>
      </BaseTab>
      
      <BaseTab :name="$t('tab_weekly')">
            <v-row align="center" justify="space-between" class="pt-1">
              <v-col md="1" class="pt-0">
                <BaseSelect
                  :label="$t('from_week')"
                  v-model="dtWFrom"
                  :lstData="dataList.lstWeek01"
                  item-text="TEXT"
                  item-value="PK"                   
                />                
              </v-col>             
              <v-col cols="1" class="pt-0">              
                <BaseDatePicker v-model="dtYFrom" year :label="$t('from_year')"></BaseDatePicker>                                       
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseSelect
                  :label="$t('to_week')"
                  v-model="dtWTo"
                  :lstData="dataList.lstWeek02"
                  item-text="TEXT"
                  item-value="PK"                   
                />                
              </v-col> 
              <v-col cols="1" class="pt-0">
                <BaseDatePicker v-model="dtYTo" year default :label="$t('to_year')"></BaseDatePicker>
              </v-col>
              <v-col md="2" class="pt-0">                   
                  <BaseSelect
                    :label="$t('ccy')"
                    v-model="lstCCY2"
                    :lstData="dataList.lstCCY"
                    item-text="NAME"
                    item-value="CODE"                   
                  />     
              </v-col>  
              <v-col cols="1" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(2)"/>
                </v-row>
              </v-col>
             
              <v-col cols="5" class="pt-0">
                
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail21" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.3" 
                    :header="dataList.headerGrid21" 
                    sel_procedure="LG_SEL_9020070_v3_02_1" 
                    :filter_paras="[
                                      dtYFrom,
                                      dtWFrom,
                                      dtYTo,
                                      dtWTo                                                                            
                                      
                                  ]"  
                    @onRowPrepared = "onRowPreparedGrid21"
                    />                     
                </v-col>             
            </v-row>    
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail22" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.3" 
                    :header="dataList.headerGrid22" 
                    sel_procedure="LG_SEL_9020070_v3_02_2" 
                    @onRowPrepared = "onRowPreparedGrid22"
                    :filter_paras="[
                                      dtYFrom,
                                      dtWFrom,
                                      dtYTo,
                                      dtWTo,
                                      lstCCY2
                                  ]"                      
                    />                     
                </v-col>             
            </v-row>          
      </BaseTab>
      
      <BaseTab :name="$t('tab_monthly')">
            <v-row align="center" justify="space-between" class="pt-1">
              <v-col cols="2" class="pt-0">              
                <BaseDatePicker v-model="dtMFrom" month default :label="$t('month_from')"></BaseDatePicker>                                        
              </v-col>
              <v-col cols="2" class="pt-0">
                <BaseDatePicker v-model="dtMTo" month default :label="$t('month_to')"></BaseDatePicker> 
              </v-col>
              <v-col md="2" class="pt-0">                   
                  <BaseSelect
                    :label="$t('ccy')"
                    v-model="lstCCY3"
                    :lstData="dataList.lstCCY"
                    item-text="NAME"
                    item-value="CODE"                   
                  />     
              </v-col> 
              <v-col cols="1" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(3)"/>
                </v-row>
              </v-col>
             
              <v-col cols="5" class="pt-0">                
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail31" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.3" 
                    :header="dataList.headerGrid31" 
                    sel_procedure="LG_SEL_9020070_v3_03_1" 
                    :filter_paras="[
                                  dtMFrom,
                                  dtMTo                               
                                  ]"  
                    @onRowPrepared = "onRowPreparedGrid31"              
                    />                     
                </v-col>             
            </v-row>  
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail32" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.3" 
                    :header="dataList.headerGrid32" 
                    sel_procedure="LG_SEL_9020070_v3_03_2" 
                    @onRowPrepared = "onRowPreparedGrid32"
                    :filter_paras="[
                                  dtMFrom,
                                  dtMTo,
                                  lstCCY3                              
                                  ]"                                   
                    />                     
                </v-col>             
            </v-row>     
      </BaseTab>
      <BaseTab :name="$t('tab_setting')">
            <v-row align="center" justify="space-between" class="pt-1">
              <v-col cols="4" class="pt-0">              
                 <BaseSelect
                    :label="$t('use_yn')"
                    v-model="P_USE_YN"
                    :lstData="dataList.lstYesNo"
                    item-text="TEXT"
                    item-value="PK"                            
                  />                                             
              </v-col>
             
              <v-col cols="8" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(9)"/>
                  <BaseButton icon_type="new" :btn_text="$t('new')" :disabled="isProcessing" @onclick="OnAddNew(9)"/>
                  <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing"  @onclick="OnSave(9)"/>
                  <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"  @onclick="OnDelete(9)"/>
                </v-row>
              </v-col>             
            </v-row>
             <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail00" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.25"                   
                    sel_procedure="LG_SEL_9020070_v3_00_0" 
                    upd_procedure="LG_UPD_9020070_v3_00_0"
                    @cellClick="onCellCickGrdDetail00"  
                    :filter_paras="[
                                  P_USE_YN                               
                                  ]" 
                    :update_paras="[
                        'PK','SEQ','ROW_CODE','ROW_NAME', 'ROW_FNAME', 'ROW_LNAME','USE_YN','TRANS_TYPE'
                      ]"
                  :header="[  
                    {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: true },    
                    {dataField: 'ROW_CODE',caption: this.$t('row_code'), allowEditing: true },
                    {dataField: 'ROW_NAME',caption: this.$t('row_name'), allowEditing: true },
                    {dataField: 'USE_YN',caption: this.$t('use_yn'), allowEditing: true,  dataType: 'checkbox' }, 
                    {dataField: 'TRANS_TYPE',caption: this.$t('trans_type'), allowEditing: true, 
                      lookup: { dataSource: this.dataList.lstTransType , displayExpr:'TRANS_NAME', valueExpr: 'TRANS_CODE' } 
                    },                                                                   
                                                                      
                  ]"                                                       
                    />                     
                </v-col>             
            </v-row>  
            <v-row align="center" justify="space-between" class="pt-1">
              <v-col cols="4" class="pt-0">              
                 <BaseSelect
                            :label="$t('item_type')"
                            v-model="P_ITEM_TYPE"
                            :lstData="dataList.lstItemType"
                            item-text="TEXT"
                            item-value="PK"                            
                          />                                             
              </v-col>
             
              <v-col cols="8" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(0)"/>
                  <BaseButton icon_type="new" :btn_text="$t('new')" :disabled="isProcessing" @onclick="OnAddNew(0)"/>
                  <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing"  @onclick="OnSave(0)"/>
                  <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"  @onclick="OnDelete(0)"/>
                </v-row>
              </v-col>             
            </v-row>
             <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail01" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.25"                   
                    sel_procedure="LG_SEL_9020070_v3_00_1" 
                    upd_procedure="LG_UPD_9020070_v3_00_1"
                    @cellDblClick="onCellDbClick"  
                    :filter_paras="[
                                  P_TLG_INQUIRY_SETTING_0_PK,
                                  P_ITEM_TYPE                               
                                  ]" 
                    :update_paras="[
                        'PK','SEQ','ROW_CODE','USE_YN','ITEM_TYPE','TARGET','TAGET_PK','TLG_INQUIRY_SETTING_0_PK'
                      ]"
                  :header="[  
                    {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: true },    
                    {dataField: 'ROW_CODE',caption: this.$t('row_code'), allowEditing: false },
                    {dataField: 'USE_YN',caption: this.$t('use_yn'), allowEditing: true,  dataType: 'checkbox' }, 
                    {dataField: 'ITEM_TYPE',caption: this.$t('item_type'), allowEditing: true,
                      lookup: { dataSource: this.dataList.lstItemType02, displayExpr:'TEXT', valueExpr: 'PK' } 
                    }, 
                    {dataField: 'TARGET',caption: this.$t('target'), allowEditing: false}                                                                    
                                                                      
                  ]"                                                       
                    />                     
                </v-col>             
            </v-row>  
              
      </BaseTab>
    </BaseTabs>            
    <confirm-dialog ref="confirmDialog" @onConfirm="OnSearch('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>

    <itemdialog ref="refItemDialogMulti" @callBackData="onMappingAll" />
    <spec-dialog ref="refSpecDialogMulti" @returnSpecInfo="onMappingAll" />
    <item-group-dialog ref="refItemGroupDialogMulti" @returnItemGroupInfo="onMappingAll" />
    <s-t-item-dialog ref="refSTItemDialogMulti" @callBackData="onMappingAll" />
    <itemdialog ref="refItemDialog" @callBackData="onMappingOne" />
    <spec-dialog ref="refSpecDialog" @returnSpecInfo="onMappingOne" />
    <item-group-dialog ref="refItemGroupDialog" @returnItemGroupInfo="onMappingOne" />
    <s-t-item-dialog ref="refSTItemDialog" @callBackData="onMappingOne" />
  </v-container>
</template>

<script>

import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import itemdialog from '@/pages/90/20/9020070_POP_ITEM';
import SpecDialog from "@/components/dialog/SpecDialog";
import ItemGroupDialog from "@/components/dialog/ItemGroupDialog";
import STItemDialog from "@/components/dialog/STItemDialog";
export default {
  layout: "default",
  middleware: "user",
  
  components: {
    ConfirmDialog,
    AlertDialog,
    itemdialog,
    ItemGroupDialog,
    STItemDialog,    
    SpecDialog
  },
  data: () => ({  
    isBegin: 1,
    dtMFrom:  "" ,
    dtMTo: "",
    dtDateFrom:"",
    dtDateTo:"",
    dtYFrom:0,
    dtYTo:0,
    dtWFrom:"",
    dtWTo:"",
    dtWeek: "",
    dtYear: "",
    P_ITEM_TYPE: "",
    P_TLG_INQUIRY_SETTING_0_PK: "",
    P_USE_YN: "",
    lstCCY1: "",
    lstCCY2: "",
    lstCCY3: "",
    dataList: {
      headerGrid01: [],
      headerGrid02: [],            
      headerGrid03: [],            
      headerGrid11: [],
      headerGrid12: [],
      headerGrid13: [],
      headerGrid21: [],
      headerGrid22: [],
      headerGrid23: [],
      headerGrid31: [],      
      headerGrid32: [],
      headerGrid33: [],
      lstCompany1: [],
      lstWeek00: [], 
      lstWeek01: [],   
      lstWeek02: [],  
      lstWeekDF: [],     
      lstDefRateType: [{PK: '1', TEXT: 'Per(%)'}, {PK: '2', TEXT: 'PPM'}], 
      lstItemType02: [],
      lstItemType:[],
      lstYesNo:[],
      lstCCY: [],
      lstTransType: []         
    },
    isShowMess: "N",
    selectedTab: "1",
    common: {    
      dtDateFrom: ""  ,
      dtDateTo: "",
      lstCompany: "",   
      txtCustomerPK: "" ,
      txtCustomerName: "",
      txtItemPK: "",
      txtItemName: "",
      lstOrderType2: "IN",
      lstDefRateType: "1",      
      txtCCYUnit: ""
    },

    lstHeader01:[],
    execkey01: "",
    execkey02: "",
    execkey03: "",
    limitHeight01: 0,
    limitHeight02: 0,
    objClick: "",
    cellDblClickGrdDetail: {},
    cellClickGrdDetail00: {}
  }),
  created() {
    /*TODO: */
   this.dataList.lstItemType = [{PK: '', TEXT: this.$t('select_all')},{PK: 'ITEM_GROUP', TEXT: this.$t('item_group')}, {PK: 'ST_ITEM', TEXT: this.$t('st_item')}, {PK: 'ITEM_CODE', TEXT: this.$t('item_code')}];
   this.dataList.lstItemType02 = [{PK: 'ITEM_GROUP', TEXT: this.$t('item_group')}, {PK: 'ST_ITEM', TEXT: this.$t('st_item')}, {PK: 'ITEM_CODE', TEXT: this.$t('item_code')}]    ;
   this.dataList.lstYesNo = [{PK: '', TEXT: this.$t('all')}, {PK: 'Y', TEXT: this.$t('yes')}, {PK: 'N', TEXT: this.$t('no')}]    
   this.SYS_SEL_LIST_COMPANY([this.user.PK, '', '', '', '', 5]);
   this.getListCodes();
   this.getListTransType();
   
   this.limitHeight();
   this.initView();
   this.getWeekDF();
  },

 watch: {   
   dtYear(val)
    {
      if (this.isBegin === 0)
      {
        this.getWeekListWeek();
      }
    },   
    dtYFrom(val)
    {
      if (this.isBegin === 0)
      {
        this.getWeekListFrom();
      }
    },
    dtYTo(val)
    {
      if (this.isBegin === 0)
      {
        this.getWeekListTo();
      }
    },
    
    "common.lstCCY"(val)
    {     
      //this.getCCYUnit();      
    }
   },
 
  mounted() {
    /*TODO: */
    this.dtMFrom = new Date().toISOString().substr(0, 4) + "01" ;
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    
  },
  methods: {
    
    limitHeight() {
      this.limitHeight01 =  this.windowHeight - 250;
      this.limitHeight02 =  this.windowHeight - 250;
    },

    onCellCickGrdDetail00(_event){
      this.cellClickGrdDetail00 = _event.data; 
      this.P_TLG_INQUIRY_SETTING_0_PK = _event.data.PK;
      if(this._hasValue(this.P_TLG_INQUIRY_SETTING_0_PK) ){
        if (_event.data._rowstatus == 'i')
        {
          this.$refs.grdDetail01.Clear();
          return;
        }
        this.$refs.grdDetail01.loadData() ;
      }
    },

    onAfterLoad(obj)
    {
       switch(obj)
       {
         case "12":
            this.$refs.grdDetail12.reFresh();
           break;
         case "13":
            this.$refs.grdDetail13.reFresh();
           break;  
       }
    },
    tabchanged1(val)
    {
      switch(val)
       {
         case 0:
            this.$refs.grdDetail12.reFresh();
           break;
         case 1:
            this.$refs.grdDetail13.reFresh();
           break;  
       }
    },
     tabchanged2(val)
    {
      switch(val)
       {
         case 0:
            this.$refs.grdDetail22.reFresh();
           break;
         case 1:
            this.$refs.grdDetail23.reFresh();
           break;  
       }
    },
     tabchanged3(val)
    {
      switch(val)
       {
         case 0:
            this.$refs.grdDetail32.reFresh();
           break;
         case 1:
            this.$refs.grdDetail33.reFresh();
           break;  
       }
    },

    onCellDbClick(_event) { 
        this.cellDblClickGrdDetail = _event;        
        if(_event.column.dataField == "TARGET")
        {
          
          this.objClick = _event.data.ITEM_TYPE;
          switch (this.objClick  ) {
          case "ITEM_CODE":  
              this.$refs.refItemDialog.multiSelectMode = false;  
              this.$refs.refItemDialog.dialogIsShow = true;
            break;
          case "ITEM_GROUP":
            this.$refs.refItemGroupDialog.dialogIsShow = true;
            break; 
          case "ST_ITEM":
            this.$refs.refSTItemDialog.dialogIsShow = true;
            break;    
        }
        
       
        }                 
    }, 

    onMappingAll(objData) {
      if (objData) {  
       switch(this.objClick)
        {
          case "ITEM_CODE":
            objData.forEach(item => {
              let insertRow = {};                     
              insertRow.PK = this._uniqueID(); 
              insertRow.SEQ = this.$refs.grdDetail01.getDataSource().length + 1 ; 
              
              insertRow.ROW_CODE = this.cellClickGrdDetail00.ROW_CODE;                            
              insertRow.USE_YN = 'Y';
              insertRow.ITEM_TYPE = this.objClick;          
              insertRow.TARGET = item.ITEM_CODE + ' - ' + item.ITEM_NAME;
              insertRow.TAGET_PK = item.PK;
              insertRow.TLG_INQUIRY_SETTING_0_PK = this.cellClickGrdDetail00.PK ;
              
              this.$refs.grdDetail01.addRowStruct(insertRow); 

            });     
          break;
          case "ITEM_GROUP":

              let insertRow = {};                     
              insertRow.PK = this._uniqueID(); 
              insertRow.SEQ = this.$refs.grdDetail01.getDataSource().length + 1 ; 
              
              insertRow.ROW_CODE = this.cellClickGrdDetail00.ROW_CODE;                            
              insertRow.USE_YN = 'Y';
              insertRow.ITEM_TYPE = this.objClick;          
              insertRow.TARGET = objData.GRP_CD + ' - ' + objData.GRP_NM;
              insertRow.TAGET_PK = objData.PK;
              insertRow.TLG_INQUIRY_SETTING_0_PK = this.cellClickGrdDetail00.PK ;
              
              this.$refs.grdDetail01.addRowStruct(insertRow); 
           
          break;
          case "ST_ITEM":     
       
              let insertRow2 = {};                     
              insertRow2.PK = this._uniqueID(); 
              insertRow2.SEQ = this.$refs.grdDetail01.getDataSource().length + 1 ; 
              
              insertRow2.ROW_CODE = this.cellClickGrdDetail00.ROW_CODE;                            
              insertRow2.USE_YN = 'Y';
              insertRow2.ITEM_TYPE = this.objClick;          
              insertRow2.TARGET = objData.ITEM_CODE + ' - ' + objData.ITEM_NAME;
              insertRow2.TAGET_PK = objData.PK;
              insertRow2.TLG_INQUIRY_SETTING_0_PK = this.cellClickGrdDetail00.PK ;
              
              this.$refs.grdDetail01.addRowStruct(insertRow2);    
               
          break;
        }         
      }     
    },


    onMappingOne(item) {
      if (item) {  
        let target_name = "";
        let target_code = "";
        let target_pk = "";      
        switch(this.objClick)
        {
          case "ITEM_CODE":
            target_pk = item.PK;
            target_code = item.ITEM_CODE;
            target_name = item.ITEM_NAME; 
            break;
          case "ITEM_GROUP":
            target_pk = item.PK;
            target_code = item.GRP_CD;
            target_name = item.GRP_NM;               
          break;
          case "ST_ITEM":          
            target_pk = item.PK;
            target_code = item.ITEM_CODE;
            target_name = item.ITEM_NAME;     
               
          break;

        }
        let pk = this.cellDblClickGrdDetail.data.PK;
        this.$refs.grdDetail01.setCellValue('TAGET_PK',target_pk,pk, 'PK'); 
        this.$refs.grdDetail01.setCellValue('TARGET',target_code + ' - ' + target_name,pk, 'PK');
        this.$refs.grdDetail01.setCellValue('ROW_NAME',target_code,pk, 'PK');
      }     
    },


    onClearData(obj)
    {             
        if (obj == "ITEM1")
        {
          this.common.txtItemPK = '';
          this.common.txtItemName = '';
        }
        if (obj == "CUSTOMER01")
        {
          this.common.txtCustomerPK = '';
          this.common.txtCustomerName = '';
        }     
    },
    
    processHeader(id) {      
                this.dataList.headerGrid01 = [
                  {
                      caption: this.$t("qty"),
                      alignment: "center",
                      
                      columns: [                    
                        {dataField: 'CODE_NM',caption: this.$t('code'), allowEditing: false,width: 200, allowMerge:true },                              
                      ],
                  },                  
                ];
                this.dataList.headerGrid02 = [
                  {
                      caption: this.$t("amount"),
                      alignment: "center",
                      columns: [                    
                        {dataField: 'CODE_NM',caption: this.$t('code'), allowEditing: false,width: 200, allowMerge:true  },                              
                      ],
                  },                  
                ];
                let fieldCaption1 = "";                
                let fieldCaption2 = "";
                let dataField = "";
                let fieldName = "";
                let fieldWidth = 85;                
                let next = 0;
                let i = 1;
                while (next == 0)
                {
                  try
                  {
                    fieldName = "COL" + i.toString().padStart(3, '0');                    
                    fieldCaption1 = this.lstHeader01[0][fieldName];
                    fieldCaption2 = this.lstHeader01[1][fieldName];
                    dataField = this.lstHeader01[2][fieldName];


                    if (this._hasValue(fieldCaption1))
                    {
                      this.dataList.headerGrid01.push(this.pushColumn(dataField, fieldCaption1,  fieldCaption2, fieldWidth, 0));   
                      this.dataList.headerGrid02.push(this.pushColumn(dataField, fieldCaption1,  fieldCaption2, fieldWidth, 0));                                                               
                    }
                    else
                    {
                      next = 1;
                    }
                    i = i + 1;
                  }
                  catch
                  {
                    next = 1;
                  }
                }
              this.dataList.headerGrid01.push(this.pushColumn("ZZZ", '-',  '-', fieldWidth, -1));   
              this.dataList.headerGrid02.push(this.pushColumn("ZZZ", '-',  '-', fieldWidth, -1));                                              
              switch(id)      
              {
                case 1:
                  this.dataList.headerGrid11 = [...this.dataList.headerGrid01];
                  this.dataList.headerGrid12 = [...this.dataList.headerGrid02];               
                  this.$refs.grdDetail11.reRender();
                  this.$refs.grdDetail12.reRender();                               
                  this.$refs.grdDetail11.loadData();
                  this.$refs.grdDetail12.loadData();
                break;
                case 2:
                  this.dataList.headerGrid21 = [...this.dataList.headerGrid01];
                  this.$refs.grdDetail21.reRender();                    
                  this.$refs.grdDetail21.loadData();
                break;
                case 3:
                  this.dataList.headerGrid31 = [...this.dataList.headerGrid01];              
                  this.$refs.grdDetail31.reRender();                 
                  this.$refs.grdDetail31.loadData();                 
                break;
              }
              //this.onProcessData(id); 
              
      }, 
    processHeader02(id) {      
                this.dataList.headerGrid01 = [
                  {
                      caption: this.$t("qty"),
                      alignment: "center",
                      
                      columns: [                    
                        {dataField: 'CODE_NM',caption: this.$t('code'), allowEditing: false,width: 200, allowMerge:true },                              
                      ],
                  },                  
                ];
                this.dataList.headerGrid02 = [
                  {
                      caption: this.$t("amount"),
                      alignment: "center",
                      columns: [                    
                        {dataField: 'CODE_NM',caption: this.$t('code'), allowEditing: false,width: 200, allowMerge:true  },                              
                      ],
                  },                  
                ];
                let fieldCaption1 = "";                
                let fieldCaption2 = "";
                let dataField = "";
                let fieldName = "";
                let fieldWidth = 85;                
                //let next = 0;
                //let i = 1;
                for (let i = 0; i< this.lstHeader01.length; i++)
                {
                                      
                    fieldCaption1 = this.lstHeader01[i]['FIELD_CAPTION1'];
                    fieldCaption2 = this.lstHeader01[i]['FIELD_CAPTION2'];
                    dataField = this.lstHeader01[i]['FIELD_NAME'];

                    if (this._hasValue(fieldCaption1))
                    {
                      this.dataList.headerGrid01.push(this.pushColumn(dataField, fieldCaption1,  fieldCaption2, fieldWidth, 0));   
                      this.dataList.headerGrid02.push(this.pushColumn(dataField, fieldCaption1,  fieldCaption2, fieldWidth, 0));                                                               
                    }
                    
                }
              this.dataList.headerGrid01.push(this.pushColumn("ZZZ", '-',  '-', fieldWidth, -1));   
              this.dataList.headerGrid02.push(this.pushColumn("ZZZ", '-',  '-', fieldWidth, -1));                                              
              switch(id)      
              {
               
                case 2:
                  this.dataList.headerGrid21 = [...this.dataList.headerGrid01];
                  this.dataList.headerGrid22 = [...this.dataList.headerGrid02];
                  this.$refs.grdDetail21.reRender();
                  this.$refs.grdDetail22.reRender(); 
                  this.$refs.grdDetail21.loadData();
                  this.$refs.grdDetail22.loadData();
                break;
                case 3:
                  this.dataList.headerGrid31 = [...this.dataList.headerGrid01];
                  this.dataList.headerGrid32 = [...this.dataList.headerGrid02];
                  this.$refs.grdDetail31.reRender();
                  this.$refs.grdDetail32.reRender(); 
                  this.$refs.grdDetail31.loadData();
                  this.$refs.grdDetail32.loadData();                
                break;
              }
              //this.onProcessData(id); 
              
      },   
    pushColumn(fieldName, fieldCaption1, fieldCaption2, fieldWidth, isNumber) {
                let col;
                if (isNumber === -1)
                {
                  col = 
                  {   caption: fieldCaption1,
                      alignment: "center",
                      columns: [                    
                        {dataField: fieldName,caption: fieldCaption2, allowEditing: false},                              
                      ],
                  };
                 
                }
                else
                {
                  col = 
                  {   caption: fieldCaption1,
                      alignment: "center",
                      columns: [                    
                        {dataField: fieldName,caption: fieldCaption2, allowEditing: false,width: fieldWidth,formatFloat: isNumber},                              
                      ],
                  };
                }
                return col;
            },   
    initView() {
              this.dataList.headerGrid01 = [
                  {
                      caption: this.$t("qty"),
                      alignment: "center",
                      columns: [                    
                        {dataField: 'CODE_NM',caption: this.$t('code'), allowEditing: false },                              
                      ],
                  },                  
                ];
                this.dataList.headerGrid02 = [
                  {
                      caption: this.$t("amount"),
                      alignment: "center",
                      columns: [                    
                        {dataField: 'CODE_NM',caption: this.$t('code'), allowEditing: false },                              
                      ],
                  },                  
                ];
                
              
               this.dataList.headerGrid11 = [...this.dataList.headerGrid01];            
               this.dataList.headerGrid12 = [...this.dataList.headerGrid02];              
               this.dataList.headerGrid21 = [...this.dataList.headerGrid01];    
               this.dataList.headerGrid22 = [...this.dataList.headerGrid01];           
            },

    OnSearch(obj) { 
      if (obj == 0)
      {
        this.$refs.grdDetail01.loadData();
      } 
      else if (obj == 9)
      {
        this.$refs.grdDetail00.loadData();
      } 
      else
      {
        this.getHeader01(obj); 
      }          
                             
    },
//'PK','SEQ','ROW_NAME','USE_YN','ITEM_TYPE','TARGET','TAGET_PK'
    OnAddNew(obj) { 
      if (obj == 9)
      {
        let insertRow = {};                     
          insertRow.PK = this._uniqueID(); 
          insertRow.SEQ = this.$refs.grdDetail00.getDataSource().length + 1 ;                              
          insertRow.USE_YN = 'Y';
          insertRow.TRANS_TYPE = "O10";
                   
          this.$refs.grdDetail00.addRowStruct(insertRow); 
      }     
      else if (obj == 0)
      {
        if (!this._hasValue(this.P_TLG_INQUIRY_SETTING_0_PK))
        {
          this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_row_first"));
          return;
        }
        
        if (this.cellClickGrdDetail00._rowstatus == 'i')
        {
          this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_save_row_first"));
          return;
        }
        
        if (! this._hasValue(this.P_ITEM_TYPE))
        {
          this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_item_type_first"));
          return;
        }
        this.objClick = this.P_ITEM_TYPE;
        switch (this.P_ITEM_TYPE) {
          case "ITEM_CODE":  
              this.$refs.refItemDialogMulti.multiSelectMode = true;  
              this.$refs.refItemDialogMulti.dialogIsShow = true;
            break;
          case "ITEM_GROUP":
            this.$refs.refItemGroupDialogMulti.dialogIsShow = true;
            break; 
          case "ST_ITEM":
            this.$refs.refSTItemDialogMulti.dialogIsShow = true;
            break;   
        }
        // let insertRow = {};                     
        //   insertRow.PK = this._uniqueID(); 
        //   insertRow.SEQ = this.$refs.grdDetail01.getDataSource().length + 1 ; 
          
        //   insertRow.ROW_CODE = this.cellClickGrdDetail00.ROW_CODE;                            
        //   insertRow.USE_YN = 'Y';
        //   insertRow.ITEM_TYPE =  this.dataList.lstItemType02[0]["PK"];;          
        //   insertRow.TARGET = '';
        //   insertRow.TAGET_PK = '';
        //   insertRow.TLG_INQUIRY_SETTING_0_PK = this.cellClickGrdDetail00.PK ;
          
        //   this.$refs.grdDetail01.addRowStruct(insertRow); 
      }                         
    },

     OnSave(obj) { 
      if (obj == 9)
      {
          this.$refs.grdDetail00.saveData(); 
      }  
      else if (obj == 0)
      {
          this.$refs.grdDetail01.saveData(); 
      }                         
    },

    OnDelete(obj) { 
      if (obj == 9)
      {
          this.$refs.grdDetail00.deleteRows();
      }   
      else if (obj == 0)
      {
          this.$refs.grdDetail01.deleteRows();
      }                        
    },

    onCellPreparedGrid11(e) {            
      
      if(e.rowType === "data") { 
        // if (e.column.caption == "ROW_NAME")
        // {
          if (e.value == "PROD QTYzzz (CASTING)")
          {
            e.value = "PROD QTY" + "\n" + "(CASTING)";
            console.log(e, 'test');
            alert(e.value);
          }        
        // }     
      }  
    },

    onRowPreparedGrid11(e) {  
      this.onRowPreparedGrid_ALL(e);          
    },
    onRowPreparedGrid21(e) {  
      this.onRowPreparedGrid_ALL(e);          
    },
    onRowPreparedGrid31(e) {  
      this.onRowPreparedGrid_ALL(e);          
    },
    onRowPreparedGrid12(e) {  
      this.onRowPreparedGrid_ALL(e);          
    },
    onRowPreparedGrid22(e) {  
      this.onRowPreparedGrid_ALL(e);          
    },
    onRowPreparedGrid32(e) {  
      this.onRowPreparedGrid_ALL(e);          
    },
   
    onRowPreparedGrid_ALL(e) {      
      if(e.rowType === "data") {       
        if(e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFE599";
       
        }
        else if(e.data.ORDERS === 2) {
          //e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#8AE8E8";
        }       
      }  
    },
    
    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_GET_COMMON_LIST",
        para: _param,
      };
      this.dataList.lstCompany1 = await this._dsoCall(dso, "select", false);
      this.dataList.lstCompany1.unshift({PK: "", TEXT: ""});
      this.common.lstCompany = "";
      // if (this.dataList.lstCompany1.length > 0) {
      //   this.common.lstCompany = this.dataList.lstCompany1[0]["PK"];        
      // }     
    },
    /*NOTE: */
    async GSF20_LG_SEL_WORK_PROCESS_01() {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_SEL_WORK_PROCESS_01",
        para: null,
      };
      this.dataList.lstDefRateType = await this._dsoCall(dso, "select", false);
      this.dataList.lstDefRateType.unshift({PK: "", TEXT: ""});
      this.common.lstDefRateType = "";      
    },
    async getListTransType() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9020070_V3_00_TR_TYPE",
        para: null,
      };
      this.dataList.lstTransType = await this._dsoCall(dso, "select", false);
      this.dataList.lstTransType.unshift({TRANS_CODE: "", TRANS_NAME: ""});      
      //this.$refs.grdDetail00.reRender();    
    },

    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['LGCM0100'],  this.user.TCO_COMPANY_PK  );
      this.dataList.lstCCY = lstCommoncode[0];   
      this.dataList.lstCCY.unshift({CODE: "", NAME: ""});
      this.lstCCY1 = "KRW";
      this.lstCCY2 = "KRW";
      this.lstCCY3 = "KRW";
      
    },

    async getCCYUnit() {
      const dso = {
        type: "process",
        updpro: "LG_SEL_9020OTM120_00_3",
        para: [this.common.lstCCY],
      };
      let result01 = await this._dsoCall(dso, "process", false);     
      if (result01.length > 0)
        {
          this.common.txtCCYUnit = result01[0].CCY_UNIT;
        }    
    },
    
    async getWeekListWeek() {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_SEL_GET_WEEKS_BY_YEAR",
        para: [this.dtYear],
      };
      this.dataList.lstWeek00 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstWeek01.length > 0) {
        if (this.isBegin === 1)
        {
          this.dtWeek =  this.dataList.lstWeekDF[0]["W_TO"];              
        }
        else
        {
          this.dtWeek = this.dataList.lstWeek00[0]["PK"]; 
        }                   
      }     
    },

    async getWeekListFrom() {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_SEL_GET_WEEKS_BY_YEAR",
        para: [this.dtYFrom],
      };
      this.dataList.lstWeek01 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstWeek01.length > 0) {
        if (this.isBegin === 1)
        {
          this.dtWFrom =  this.dataList.lstWeekDF[0]["W_FROM"];   
          this.getWeekListTo();      
        }
        else
        {
          this.dtWFrom = this.dataList.lstWeek01[0]["PK"]; 
        }                   
      }     
    },
    async getWeekListTo() {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_SEL_GET_WEEKS_BY_YEAR",
        para: [this.dtYTo],
      };
      this.dataList.lstWeek02 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstWeek02.length > 0) {
        if (this.isBegin === 1)
        {
          this.dtWTo = this.dataList.lstWeekDF[0]["W_TO"];  
          this.isBegin = 0; 
        }
        else
        {
          this.dtWTo = this.dataList.lstWeek02[0]["PK"]; 
        }
      }     
    },
    async getWeekDF() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9020070_v3_DF_1",
        para: [''],
      };
      this.dataList.lstWeekDF = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstWeekDF.length > 0) {
          this.dtYFrom = this.dataList.lstWeekDF[0]["Y_FROM"];
          this.dtYTo = this.dataList.lstWeekDF[0]["Y_TO"];
          this.dtMFrom = this.dataList.lstWeekDF[0]["M_FROM"];
          //alert(this.dataList.lstWeekDF[0]["Y_FROM"]);
          //alert(this.dtYFrom);
          this.getWeekListFrom();    
          this.getWeekListWeek();
      }     
    },

    async getHeader01(obj) {
      if (obj === 1) 
      {
        const  dso = {
          type: "process",
          updpro: "LG_PRO_9020070_v3_01_1",
          para: [this.dtYear, this.dtWeek]
        };
        this.lstHeader01 = await this._dsoCall(dso, "process", false);     
        if (this.lstHeader01.length > 0)
        {
          this.processHeader(obj);
        }
      }
      else if (obj === 2) 
      {
        const dso2 = {
          type: "process",
          updpro: "LG_PRO_9020070_v3_02_1",
          para: [this.dtYFrom,this.dtWFrom,this.dtYTo,this.dtWTo]
        };
        this.lstHeader01 = await this._dsoCall(dso2, "process", false);     
        if (this.lstHeader01.length > 0)
        {
          this.processHeader02(obj);
        }
      }
      else if (obj === 3) 
      {
        const dso3 = {
          type: "process",
          updpro: "LG_PRO_9020070_v3_03_1",
          para: [this.dtMFrom, this.dtMTo]
        };
        this.lstHeader01 = await this._dsoCall(dso3, "process", false);     
        if (this.lstHeader01.length > 0)
        {
          this.processHeader02(obj);
        }
      }
         
        
    },
  
  }
};
</script>

<style>
.btn {
  min-width: 100px;
  min-height: 30px;
  max-width: 100px;
  max-height: 30px;
}
</style>
