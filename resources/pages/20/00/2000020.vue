<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">

              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                     <v-row align="center" justify="space-between" >
                        <v-col md="1" class="pt-3">
                            <BaseSelect
                              :label="$t('packing_type')"
                              v-model="modelSearch.P_PACKING_TYPE"
                              :lstData="dataList.lstPackingType"
                              item-text="NAME"
                              item-value="CODE"
                            />
                        </v-col>
                        <v-col md="2" class="pt-3">
                          <BaseInput v-model="modelSearch.P_CUST" :label="$t('customer')" />
                        </v-col>
                        <v-col md="2"  class="pt-3">
                          <BaseInput v-model="modelSearch.P_DELI_LOC" :label="$t('deli_location')" />                                          
                        </v-col>
                        <v-col md="2"  class="pt-3">
                          <BaseInput v-model="modelSearch.P_ITEM" :label="$t('item')" />                          
                        </v-col>
                        <v-col md="5" class="pt-3">  
                              <v-row justify="end" class="mr-1"> 
                                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>                                   
                                  <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="isProcessing" @onclick="onClickButton('btnAddNew')"/>                                                                                
                                  <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"  @onclick="onClickButton('btnDelete')"/>
                                  <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSave')"/>
                                  <BaseButton icon_type="process" :btn_text="$t('make_default')" :disabled="isProcessing" @onclick="onClickButton('btnMakeDefault')"/>
                                  <BaseButton icon_type="copy" :btn_text="$t('copy_from')" :disabled="isProcessing" @onclick="onClickButton('btnCopy')"/>
                              </v-row>                                                                                                  
                        </v-col>                                             
                     </v-row>
                   
                  </v-card>
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                        <v-row align="center" justify="space-between"> 
                          <v-col md="1" class="pt-3">
                            <BaseSelect
                              :label="$t('columns_set')"
                              v-model="modelSet.lstColumns"
                              :lstData="dataList.lstColumns"
                              item-text="NAME"
                              item-value="CODE"
                            />                          
                          </v-col>
                          <v-col md="2" class="pt-3">
                            <BaseInput v-model="modelSet.txtSetText" :label="$t('customer')" >  
                              <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon :disabled="isProcessing" @onclick="onClearDeliTo" />           
                                <BaseButton icon_type="find" onlyIcon :disabled="isProcessing" @onclick="onClickLabel('CUSTOMER01')" />
                              </template> 
                            </BaseInput>
                          </v-col>

                          <v-col md="2" class="pt-3">
                            <BaseSelect
                              :label="$t('packing_group')"
                              v-model="modelSet.lstSetPackingGroup"
                              :lstData="dataList.lstSetPackingGroup"
                              item-text="NAME"
                              item-value="CODE"
                            />                           
                          </v-col>  
                          <v-col md="2" class="pt-3">
                            <BaseSelect
                              :label="$t('packing_type')"
                              v-model="modelSet.lstSetPackingType"
                              :lstData="dataList.lstSetPackingType"
                              item-text="NAME"
                              item-value="CODE"
                            />                            
                          </v-col> 
                          <v-col md="2" class="pt-3">
                            <BaseDatePicker
                              v-model="modelSet.dtSetDT"
                              :label="$t('apply_date')"
                              default
                            />               
                          </v-col>                                               
                          <v-col md="1" class="pt-3">  
                            <v-row justify="end" class="mr-1"> 
                              <BaseButton icon_type="move_down" :btn_text="$t('set_data')" :disabled="isProcessing" @onclick="onClickButton('btnSetData')"/>                                                                                              
                             </v-row> 
                          </v-col>
                           <v-col md="2" class="pt-3"  align="center">
                            <i style="color:red; ">{{$t('rows')}} : {{this.rowscount}}  </i>    
                          </v-col>                        
                        </v-row>
                  </v-card> 
                </v-col>
              </v-row>              
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"                   
                    sel_procedure="LG_SEL_2000020_1_NOCACHE"
                    upd_procedure="LG_UPD_2000020_1"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                   
                    :filter_paras="[
                          this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_PACKING_TYPE,
                          this.modelSearch.P_CUST,
                          this.modelSearch.P_DELI_LOC,
                          this.modelSearch.P_ITEM
                      ]"                   
                    :update_paras="[
                        'PK','STT','CUST_GROUP','PARTNER_NM','DELI_BY','DELI_LOC','PACKING_GROUP','PACKING_TYPE','ITEM_CODE','ITEM_NAME','FILE_ATTACH',
                        'UOM','PACKING_QTY','PACKING_QTY_01','PACKING_UOM_01','PACKING_QTY_02','PACKING_UOM_02','PACKING_SIZE','CBM','NET_WEIGHT','GROSS_WEIGHT',
                        'APPLY_FROM','APPLY_TO','CRT_BY','MOD_BY','DESCRIPTION','TLG_IT_ITEM_PK','TCO_BUSPARTNER_PK','DELI_LOC_PK','TLG_IT_ITEMGRP_PK'
                      ]"
                  :header="[                                          
                    {dataField: 'STT',caption: this.$t('no'), allowEditing: false },   
                    {dataField: 'CUST_GROUP',caption: this.$t('cust_group'), allowEditing: false }, 
                    {dataField: 'PARTNER_NM',caption: this.$t('customer'), allowEditing: false }, 
                    {dataField: 'DELI_BY',caption: this.$t('deli_by'), allowEditing: false, visible:false }, 
                    {dataField: 'DELI_LOC',caption: this.$t('deli_location'), allowEditing: false, visible:false },  
                    {dataField: 'PACKING_GROUP',caption: this.$t('packing_group'), allowEditing: true,
                      lookup: { dataSource: this.dataList.lstSetPackingGroup, displayExpr:'NAME', valueExpr: 'CODE' } 
                    }, 
                    {dataField: 'PACKING_TYPE',caption: this.$t('packing_type'), allowEditing: true,
                      lookup: { dataSource: this.dataList.lstSetPackingType, displayExpr:'NAME', valueExpr: 'CODE' } 
                    }, 
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false }, 
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },       
                    {dataField: 'FILE_ATTACH',caption: this.$t('file_attach'), allowEditing: false, formatFloat: '0' },                                  
                    {dataField: 'UOM',caption: this.$t('uom'), allowEditing: true,
                      lookup: { dataSource: this.dataList.lstUOM, displayExpr:'NAME', valueExpr: 'CODE' } 
                    },
                   
                    {dataField: 'PACKING_QTY',caption: this.$t('packing_qty'), allowEditing: true, formatFloat:'0' },
                    {dataField: 'PACKING_QTY_01',caption: this.$t('packing_qty_1'), allowEditing: true, formatFloat:'0' },
                    {dataField: 'PACKING_UOM_01',caption: this.$t('packing_uom_1'), allowEditing: true},
                    {dataField: 'PACKING_QTY_02',caption: this.$t('packing_qty_2'), allowEditing: true, formatFloat:'0' },
                    {dataField: 'PACKING_UOM_02',caption: this.$t('packing_uom_2'), allowEditing: true},

                    {dataField: 'PACKING_SIZE',caption: this.$t('size'), allowEditing: true, visible: false, formatFloat:'2' }, 
                    {dataField: 'CBM',caption: this.$t('cbm'), allowEditing: true, formatFloat:'3'}, 
                    {dataField: 'NET_WEIGHT',caption: this.$t('net_weight'), allowEditing: true, formatFloat:'2'}, 
                    {dataField: 'GROSS_WEIGHT',caption: this.$t('gross_weight'), allowEditing: true, formatFloat:'2'}, 
                    
                    {dataField: 'APPLY_FROM',caption: this.$t('apply_from'), allowEditing: true,     dataType:'date' },                                                                      
                    {dataField: 'APPLY_TO',caption: this.$t('apply_to'), allowEditing: true,     dataType:'date' },   

                    {dataField: 'CRT_BY',caption: this.$t('create_by'), allowEditing: false },    
                    {dataField: 'MOD_BY',caption: this.$t('update_by'), allowEditing: false },
                    {dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: true },                                                                     
                    {dataField: 'TLG_IT_ITEM_PK',caption: this.$t('item_pk'), allowEditing: false, visible: false },
                    {dataField: 'TCO_BUSPARTNER_PK',caption: this.$t('TCO_BUSPARTNER_PK'), allowEditing: false, visible: false },
                    {dataField: 'DELI_LOC_PK',caption: this.$t('DELI_LOC_PK'), allowEditing: false, visible: false },
                    {dataField: 'TLG_IT_ITEMGRP_PK',caption: this.$t('TLG_IT_ITEMGRP_PK'), allowEditing: false, visible: false }
                  ]"           
                  />
                </v-col>
              </v-row>                
       
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <partner-dialog ref="delitoDialog" @callBackData="mappingPartner" />
    <add-new-dialog ref="refAddNewDialog"  @callBackData="callBackAddNew" />
    
  </v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import PartnerDialog from '@/components/dialog/PartnerDialog';
import DateControlPicker from '@/components/control/DateControl';
import AddNewDialog from '@/pages/20/00/2000020_POP_1';
import DatePicker from "@/components/control/DatePicker";
import DataGridView from "@/components/control/DataGridView";

export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    'date-control': DateControlPicker,
    'partner-dialog' : PartnerDialog,
    'add-new-dialog': AddNewDialog,
    DataGridView,
    ConfirmDialog,
    AlertDialog
  },
  data: () => ({
    dataList: {
      lstCompany1: [],
      lstPackingType: [],
      lstSetDeliBy: [],
      lstSetPackingGroup: [],   
      lstSetPackingType: [],  
      lstUOM: [],
      lstColumns:[]
    },
    selectedTab: "1",
    CustomerType: "",
    chkCheckAll1: false,

    modelSet: {      
      txtSetPK: "",
      txtSetText:"",
      lstSetPackingGroup:"",
      lstSetPackingType: "",  
      lstColumns: "",     
      dtSetDT: ""
    },
    modelSearch:{    
      P_TCO_COMPANY_PK: "",
      P_PACKING_TYPE: "",
      P_CUST: "",
      P_DELI_LOC: "",
      P_ITEM: "",     
    },
    rowscount: 0,
    objClick: "",
    P_PARTNER_PK: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.dataList.lstColumns = [{CODE:1, NAME: this.$t('customer')}, {CODE: 4, NAME: this.$t('packing_group')}, {CODE: 5, NAME: this.$t('packing_type')}, {CODE: 6, NAME: this.$t('apply_from')}, {CODE: 7, NAME: this.$t('apply_to')}];
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
   
    // this.CW_LST_CS10040(["COLUMNS", "", this.user.PK]);
    // this.CW_LST_CS10040(["UOM", "", this.user.PK]);
    // this.CW_LST_CS10040(["ITEMGROUP", "", this.user.PK]);
    this.getListCodes();
    // this.modelSearch.P_APPLY_FROM_FR = null;
    // this.modelSearch.P_APPLY_FROM_TO = null;
    // this.modelSearch.P_APPLY_TO_FR = null;
    // this.modelSearch.P_APPLY_TO_TO = null;
  },


  watch: {
    chkCheckAll1(value)
    {
     
    }
  },
  mounted() {
  
    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight * 0.7;
    }
  },
  methods: {

    onClearDeliTo()
    {      
      this.modelSet.txtSetPK = '';
      this.modelSet.txtSetText = '';     
    },
    mappingPartner(item) {      
      if(item){    
        if (this.CustomerType == 'CUSTOMER01')
        {
          this.modelSet.txtSetPK = item.PK;        
          this.modelSet.txtSetText = item.PARTNER_ID+" - "+item.PARTNER_NAME;
        }
        else if (this.CustomerType == 'BILL_TO_PK')
        {
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"BILL_TO_PK", item.PK);
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"CUSTOMER", item.PARTNER_ID+" - "+item.PARTNER_NAME);
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"_rowstatus", "UPDATE");
          this.$refs.grdDetail.instance.saveEditData();
        }
        else if (this.CustomerType == 'BILL_TO_PK')
        {
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"BILL_TO_PK", item.PK);
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"CUSTOMER", item.PARTNER_ID+" - "+item.PARTNER_NAME);
          if ( this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"DELI_TO_PK") == null)
          {
             this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"DELI_TO_PK", item.PK);
            this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"DELI_TO", item.PARTNER_ID+" - "+item.PARTNER_NAME);
          }
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"_rowstatus", "UPDATE");
          this.$refs.grdDetail.instance.saveEditData();
        }
        else if (this.CustomerType == 'DELI_TO_PK')
        {
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"DELI_TO_PK", item.PK);
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"DELI_TO", item.PARTNER_ID+" - "+item.PARTNER_NAME);
           if ( this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"BILL_TO_PK") == null)
          {
            this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"BILL_TO_PK", item.PK);
            this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"CUSTOMER", item.PARTNER_ID+" - "+item.PARTNER_NAME);
          }
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"_rowstatus", "UPDATE");
          this.$refs.grdDetail.instance.saveEditData();
        }
      }
    },

    onClickLabel(obj){
      switch(obj){
        case 'CUSTOMER01':
          this.CustomerType = obj;
          this.$refs.delitoDialog.dialogIsShow = true;
          break;
        case 'CUSTOMER02':
          this.CustomerType = obj;
          this.$refs.delitoDialog.dialogIsShow = true;
          break;  
      }
    },

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdDetail01.loadData();        
          break;       
        case "btnAddNew":                  
           this.$refs.refAddNewDialog.dataGrid1 = [];
           this.$refs.refAddNewDialog.dataGrid2 = [];
           this.$refs.refAddNewDialog.P_TCO_BUSPARTNER_PK = this.modelSearch.P_TCO_BUSPARTNER_PK;
           this.$refs.refAddNewDialog.dialogIsShow = true;
          break;
        case "btnSave":
          this.objClick = "btnSave";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_save")
          );
          break;
        case "btnDelete":
          this.objClick = "btnDelete";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_delete"),
            "warning"
          );
          break;  
        case "btnMakeDefault":
          this.objClick = "btnMakeDefault";
          let selectRows0 = this.$refs.grdDetail01.getSelectRowsData().length;    
          if(selectRows0>0){
            this.$refs.confirmDialog.showConfirm(
              this.$t("do_you_want_to_make_default_from ") + this.$refs.grdDetail01.getSelectRowsData()[0].PARTNER_NM
            );
          }
          else
          {
            this.showNotification("danger", this.$t('please_select_a_partner_to_make_default'), "");  
          }
          break;   
          
        case "btnSetData":                        
            let isUpdate = false;
            let colindex1 = "";
            let colindex2 = "";
            let updateValue1 = "";
            let updateValue2 = "";
            switch(this.modelSet.lstColumns)
            {
              case 1:
                  colindex1 = "TCO_BUSPARTNER_PK";
                  colindex2 = "PARTNER_NM";
                  updateValue1 = this.modelSet.txtSetPK;
                  updateValue2 = this.modelSet.txtSetText;
              break;             
              case 2:
                  colindex1 = "DELI_LOC_PK";
                  colindex2 = "DELI_LOC";
                  updateValue1 = this.modelSet.txtSetPK;
                  updateValue2 = this.modelSet.txtSetText;
              break;
              case 4:
                  colindex1 = "PACKING_GROUP";
                  colindex2 = "";
                  updateValue1 = this.modelSet.lstSetPackingGroup;
                  updateValue2 = "";
              break;              
              case 5:
                  colindex1 = "PACKING_TYPE";
                  colindex2 = "";
                  updateValue1 = this.modelSet.lstSetPackingType;
                  updateValue2 = "";
              break;             
              case 6:
                  colindex1 = "APPLY_FROM";
                  colindex2 = "";
                  updateValue1 = this.modelSet.dtSetDT;
                  updateValue2 = "";
              break;
              case 7:
                  colindex1 = "APPLY_TO";
                  colindex2 = "";
                  updateValue1 = this.modelSet.dtSetDT;
                  updateValue2 = "";
              break;
            }
            if (updateValue1  == "")
            {
              this.showNotification("danger", this.$t('please_input_data_beforce_set!'), "");   
              return; 
            }     
            let selectRows = this.$refs.grdDetail01.getSelectRowsData().length;    
            if (selectRows > 0)
              {
                  for (let i = 0; i < selectRows; i++) 
                  {
                        let pk = this.$refs.grdDetail01.getSelectRowsData()[i].PK;
                        this.$refs.grdDetail01.setCellValue(colindex1,updateValue1,pk);
                        if (colindex2 != "")
                        {
                          this.$refs.grdDetail01.setCellValue(colindex2,updateValue2,pk);
                        }                               
                  } 
              }  
            else
              {
                for (let i = 0; i < this.$refs.grdDetail01.getDataSource().length; i++) 
                {                                                                            
                  let pk = this.$refs.grdDetail01.getDataSource()[i].PK;
                  this.$refs.grdDetail01.setCellValue(colindex1,updateValue1,pk);           
                  if (colindex2 != "")
                  {
                    this.$refs.grdDetail01.setCellValue(colindex2,updateValue2,pk);
                  }                                                                                
                }                   
              }
            
        break;

        case "btnAgreeCF":    
          if (this.objClick == "btnSave") {
            this.$refs.grdDetail01.saveData();          
          } else if (this.objClick == "btnDelete") {
            this.$refs.grdDetail01.deleteRows();        
           } else if (this.objClick == "btnMakeDefault") {
            this.P_PARTNER_PK =  this.$refs.grdDetail01.getSelectRowsData()[0].TCO_BUSPARTNER_PK;
            this.onMakeDef();
          } 
          
          break;        
      }
    },

    async onMakeDef() {
      const dso = {
        type: "process",
        updpro: "LG_PRO_2000020_1",
        para: [this.P_PARTNER_PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success", "success", "", 5000);
      }
    },

    onChangeField(obj) {
      switch (obj) {   
        case "lstCompany1":
          this.LG_SEL_WMS_BIZ([
            this.modelSearch.P_TCO_COMPANY_PK
          ]);
          break;         
      }
    },

    callBackAddNew(objData) {
      if (objData) {
        objData.forEach(item => {         
                let insertRow = {};                     
                insertRow.PK = this._uniqueID(); 
                insertRow.TCO_BUSPARTNER_PK = item.TCO_BUSPARTNER_PK; 
                insertRow.PARTNER_NM = item.PARTNER_NM; 
                insertRow.CUST_GROUP = item.CUST_GROUP; 
                insertRow.DELI_LOC_PK = item.DELI_LOC_PK; 
                insertRow.DELI_LOC = item.DELI_LOC; 
                insertRow.DELI_BY = item.DELI_BY; 
                insertRow.PACKING_GROUP = item.PACKING_GROUP; 
                insertRow.PACKING_TYPE = item.PACKING_TYPE; 

                insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK; 
                insertRow.ITEM_CODE = item.ITEM_CODE; 
                insertRow.ITEM_NAME = item.ITEM_NAME; 
                insertRow.UOM = item.UOM; 
                insertRow.PACKING_QTY = Number(item.PACKING_QTY_01) * Number(item.PACKING_QTY_02) ; 
                insertRow.PACKING_QTY_01 = item.PACKING_QTY_01; 
                insertRow.PACKING_UOM_01 = item.PACKING_UOM_01; 
                insertRow.PACKING_QTY_02 = item.PACKING_QTY_02; 
                insertRow.PACKING_UOM_02 = item.PACKING_UOM_02;  

                insertRow.PACKING_SIZE = item.PACKING_SIZE; 
                insertRow.CBM = item.CBM; 
                insertRow.NET_WEIGHT = item.NET_WEIGHT;  
                insertRow.GROSS_WEIGHT = item.GROSS_WEIGHT;  
                insertRow.APPLY_FROM = item.APPLY_FROM; 
                insertRow.APPLY_TO = item.APPLY_TO; 
                      

                this.$refs.grdDetail01.addRowStruct(insertRow); 
        });
      }
    },
         
    /*NOTE: */
    

    onEndEditGrid(e) {     
    },
  
     /*NOTE: */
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
      //this.onChangeField("lstCompany1");
    },
     /*NOTE: */
    async LG_SEL_WMS_BIZ(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_WMS_BIZ",
        para: _param,
      };
      this.dataList.lstPackingType = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstPackingType.length > 0) {
        this.modelSearch.P_PACKING_TYPE = this.dataList.lstPackingType[0]["PK"];        
      }    
      this.$refs.grdDetail01.reRender(); 
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['BPG005','BPG003','BPG004'],  this.user.TCO_COMPANY_PK  );
      this.dataList.lstPackingType = lstCommoncode[0];
      this.dataList.lstSetPackingType = [...lstCommoncode[0]] ;
      this.dataList.lstSetDeliBy = lstCommoncode[1];
      this.dataList.lstSetPackingGroup = lstCommoncode[2];
          
      this.dataList.lstPackingType.unshift({ CODE: "", NAME: "All" });                    
      this.modelSearch.P_PACKING_TYPE = "";   
      // if (this.dataList.lstSetPackingType.length > 0) {
      //       this.modelSet.lstSetPackingType = this.dataList.lstSetPackingType[0]["CODE"];
      // }                  
    },
    /*NOTE: */
    async CW_LST_CS10040(_param) {
      const dso = {
        type: "list",
        selpro: "CW_LST_CS10040",
        para: _param
      };
      switch (_param[0]) {                         
        case "UOM":
          this.dataList.lstUOM = await this._dsoCall(dso, "select", false);                         
          if (this.dataList.lstUOM.length > 0) {
               this.modelSet.lstUOM = this.dataList.lstUOM[0]["CODE"];
           }
          break;                
      }
    }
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
