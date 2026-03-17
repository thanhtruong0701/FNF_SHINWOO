<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>     
      <v-col md="12" class="pa-1">       
        <v-row no-gutters>
          <v-col md="12">
            <v-card class="pa-2 pt-0" v-show="selectedTab === '1'">
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                     <v-row align="center" justify="space-between" >
                        <v-col md="4" class="pt-3">
                          <BaseSelect
                            :label="$t('company')"
                            v-model="modelSearch.P_TCO_COMPANY_PK"
                            :lstData="dataList.lstCompany1"
                            item-text="TEXT"
                            item-value="PK"
                            @change="onChangeField('lstCompany1')"
                          />                         
                        </v-col>
                        <v-col md="2" class="pt-3">
                          <BaseSelect
                            :label="$t('biz_center')"
                            v-model="modelSearch.P_TCO_BUSPLACE_PK"
                            :lstData="dataList.lstBizCenter1"
                            item-text="TEXT"
                            item-value="PK"                            
                          />                             
                        </v-col>
                        <v-col md="2" class="pt-3">
                          <BaseSelect
                            :label="$t('active')"
                            v-model="modelSearch.P_ACTIVE_YN"
                            :lstData="dataList.lstYesNo"
                            item-text="NAME"
                            item-value="CODE"                            
                          />                             
                        </v-col>
                        <v-col md="4" class="pt-0">
                          <BaseInput v-model="modelSearch.P_ITEM_SEARCH" :label="$t('item')" @keyPressEnter="masterSearch" />
                        
                        </v-col>                           
                     </v-row>
                    <v-row align="center" justify="space-between" > 
                      <v-col md="2"  class="pt-3">
                           <BaseDatePicker v-model="modelSearch.P_APPLY_FROM_FR" :label="$t('apply_from_from')"  />                                                                        
                        </v-col>
                        <v-col md="2"  class="pt-3">
                          <BaseDatePicker v-model="modelSearch.P_APPLY_FROM_TO" :label="$t('apply_from_to')"   />                                                  
                        </v-col>
                        <v-col md="2"  class="pt-3">
                           <BaseDatePicker v-model="modelSearch.P_APPLY_TO_FR" :label="$t('apply_to_from')"   />                                                                          
                        </v-col>
                        <v-col md="2"  class="pt-3">
                           <BaseDatePicker v-model="modelSearch.P_APPLY_TO_TO" :label="$t('apply_to_to')"   />                                                                                       
                        </v-col>  
                         <v-col md="4" class="pt-3">  
                              <v-row justify="end" class="mr-1"> 
                                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>                                   
                                  <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="isProcessing" @onclick="onClickButton('btnAddNew')"/>                                                                                
                                  <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSave')"/>
                                  <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"  @onclick="onClickButton('btnDelete')"/>
                              </v-row>                                                                                                  
                          </v-col>                           
                                                                                
                    </v-row>                    
                  </v-card>
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                        <v-row align="center" justify="space-between"> 
                          <v-col md="2" class="pt-3">
                            <BaseSelect
                              :label="$t('columns_set')"
                              v-model="modelSet.lstColumns"
                              :lstData="dataList.lstColumns"
                              item-text="NAME"
                              item-value="CODE"                            
                            />     
                            
                          </v-col>                                       
                        
                          <v-col md="2" class="pt-3">
                            <BaseSelect
                              :label="$t('ccy')"
                              v-model="modelSet.lstCurrency02"
                              :lstData="dataList.lstCurrency02"
                              item-text="NAME"
                              item-value="CODE"                            
                            />                               
                          </v-col>                                              
                          <v-col md="2" class="pt-3">
                            <BaseDatePicker v-model="modelSet.date_Apply" :label="$t('apply_date')" default  />                     
                          </v-col>    
                          <v-col md="1" class="pt-3">  
                            <v-row justify="end" class="mr-1"> 
                              <BaseButton icon_type="move_down" :btn_text="$t('set_data')" :disabled="isProcessing" @onclick="onClickButton('btnSetData')"/>                                                                                              
                             </v-row> 
                          </v-col>
                           <v-col md="5" class="pt-3"  align="center">
                            <i style="color:red; ">{{$t('rows')}} : {{this.dataGrid2.length }}  </i>    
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
                    sel_procedure="CW_SEL_CS93010_1"
                    upd_procedure="CW_UPD_CS93010_1"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                   
                    :filter_paras="[
                          this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_TCO_BUSPLACE_PK,
                          this.modelSearch.P_ITEM_SEARCH,
                          this.modelSearch.P_ACTIVE_YN,
                          this.modelSearch.P_APPLY_FROM_FR,
                          this.modelSearch.P_APPLY_FROM_TO,
                          this.modelSearch.P_APPLY_TO_FR,
                          this.modelSearch.P_APPLY_TO_TO                          
                      ]"                   
                    :update_paras="[
                        'SEQ','ITEM_CODE','ITEM_NAME','UOM','HANDLING_PRICE','CCY','APPLY_FROM','APPLY_TO','ACTIVE_YN','CREATED_BY','UPDATED_BY','TLG_HANDLING_PRICE_PK','TCS_ITEM_PK','TCO_COMPANY_PK','TCO_BUSPLACE_PK'
                      ]"
                  :header="[  
                    {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false },    
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false }, 
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },       
                                    
                    {dataField: 'UOM',caption: this.$t('unit'), allowEditing: false},

                    {dataField: 'HANDLING_PRICE',caption: this.$t('handling_unit_price'), allowEditing: true, formatFloat:'2' },  
                    {dataField: 'CCY',caption: this.$t('ccy'), allowEditing: true,
                      lookup: { dataSource: this.dataList.lstCurrency01, displayExpr:'NAME', valueExpr: 'CODE' } 
                    },                    
                   
                    {dataField: 'APPLY_FROM',caption: this.$t('apply_from_date'), allowEditing: true,     dataType:'date' },                                                                      
                    {dataField: 'APPLY_TO',caption: this.$t('apply_to_date'), allowEditing: true,     dataType:'date' },  
                    {dataField: 'ACTIVE_YN',caption: this.$t('active_yn'), allowEditing: true,  dataType: 'checkbox' },                                                                       
                    {dataField: 'CREATED_BY',caption: this.$t('created_by'), allowEditing: false },
                    {dataField: 'UPDATED_BY',caption: this.$t('updated_by'), allowEditing: false }                                                        
                  ]"           
                  />
                </v-col>
              </v-row>
            </v-card>                      
          </v-col>
        </v-row>
      </v-col>
    </v-row>    
       
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <partner-dialog ref="delitoDialog" @callBackData="mappingPartner" />
    <free-item-dialog ref="refFreeItemDialog"  @callBackData="callBackFreeItem" />
    
  </v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import PartnerDialog from '@/components/dialog/PartnerDialog';
import FreeItemDialog from '@/pages/CS/93/CS93010_POP01';


export default {
  layout: "default",
  middleware: "user",

  components: {
    'partner-dialog' : PartnerDialog,
    'free-item-dialog': FreeItemDialog,
    ConfirmDialog,
    AlertDialog
  },
  data: () => ({
    dataList: {
      lstCompany1: [],
      lstCompany2: [],
      lstBizCenter1: [],
      lstBizCenter2: [],
      lstPriceType01: [],
      lstPriceType02: [],
      lstCurrency01: [],      
      lstCurrency02: [],  
      lstUOM: [],
      lstYesNo:[],
      selectedDatas:[]
    },
    selectedTab: "1",
    CustomerType: "",
    chkCheckAll1: false,
       
    modelSet: {      
      txtPartnerPK02: "",
      txtPartnerName02:"",
      lstPriceType02:"",
      lstCurrency02: "",
      lstUOM: "",
      txtRatio: "",      
      lstColumns: "",     
      date_Apply: "",
      lstTransType02: ""
    },
    modelSearch:{
      txtPartnerName01:"",
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_APPLY_FROM_FR: "",
      P_APPLY_FROM_TO: "",
      P_APPLY_TO_FR: "",
      P_APPLY_TO_TO: "",
      P_ITEM_SEARCH: "",
      P_ACTIVE_YN: ""
    },
    format:{
      qty01: "###,###,###.00",
      ratio01: "###,###,###.00",
      price01: "###,###,###.00"
    },
    dataGrid2: [],


    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.dataList.lstYesNo = [{CODE: '', NAME: this.$t('all')},{CODE: 'Y', NAME: this.$t('yes')}, {CODE: 'N', NAME: this.$t('no')}];
    this.dataList.lstColumns = [{CODE: 'CCY', NAME: this.$t('ccy')},{CODE: 'APPLY_FROM', NAME: this.$t('apply_from')}, {CODE: 'APPLY_TO', NAME: this.$t('apply_to')}];
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
              
    this.getListCodes();
   
  },


  watch: {
    chkCheckAll1(value)
    {
      this.onChangCheckAll(value);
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
      return this.windowHeight - 350;
    }
  },
  methods: {

    onClearDeliTo()
    {      
      this.modelSearch.P_TCO_BUSPARTNER_PK = '';
      this.modelSearch.txtPartnerName01 = '';     
    },
    mappingPartner(item) {      
      if(item){    
        if (this.CustomerType == 'CUSTOMER01')
        {
          this.modelSearch.P_TCO_BUSPARTNER_PK = item.PK;        
          this.modelSearch.txtPartnerName01 = item.PARTNER_ID+" - "+item.PARTNER_NAME;
        }
        else if (this.CustomerType == 'CUSTOMER02')
        {
          this.modelSet.txtPartnerPK02 = item.PK;        
          this.modelSet.txtPartnerName02 = item.PARTNER_ID+" - "+item.PARTNER_NAME;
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

    onChangCheckAll(value)
    {
      let updValue1 = (value ? "Y":"N");
      let arrRowSelected = this.$refs.grdDetail.instance.getSelectedRowsData();
              if (arrRowSelected.length > 0)
              {
                  for (let i = 0; i < arrRowSelected.length; i++) 
                  {
                      if (this._hasValue(arrRowSelected[i].PK)) {
                        let arrIdx = this.dataGrid2.findIndex( e => e.PK == arrRowSelected[i].PK );                                         
                        this.dataGrid2[arrIdx]["CONFIRM_YN"] = updValue1;                                                                      
                        this.dataGrid2[arrIdx]._rowstatus = "UPDATE";                                   
                      } 
                  } 
              }  
              else
              {
                for (let i = 0; i < this.dataGrid2.length; i++) 
                {                                                        
                  this.dataGrid2[i]["CONFIRM_YN"] = updValue1;                                                      
                  this.dataGrid2[i]._rowstatus = "UPDATE";                                                    
                }
              }       

    },

    onClickLabel(obj){
      if(this.isPopYN)
      {
        return
      }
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
          
           this.$refs.refFreeItemDialog.dataGrid1 = [];
           this.$refs.refFreeItemDialog.dataGrid2 = [];
           this.$refs.refFreeItemDialog.P_TCO_BUSPARTNER_PK = '';
           this.$refs.refFreeItemDialog.dialogIsShow = true;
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
        case "btnGetSOPrice":
          this.objClick = "btnGetSOPrice";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_to_get_price_from_sale_order")
          );
          break;   
          
         case "btnSetData":                        
            let isUpdate = false;
            let colindex1 = "";
            let updateValue1 = "";
            switch(this.modelSet.lstColumns)
            {
             
              case "CCY":
                  colindex1 = "CCY";
                  updateValue1 = this.modelSet.lstCurrency02;
              break;             
              case "APPLY_FROM":
                  colindex1 = "APPLY_FROM";
                  updateValue1 = this.modelSet.date_Apply;
              break;
              case "APPLY_TO":
                  colindex1 = "APPLY_TO";
                  updateValue1 = this.modelSet.date_Apply;
              break;
            }
            if (!this._hasValue(updateValue1))
            {
              this.showNotification("danger", this.$t('please_input_data_beforce_set!'), "");   
              return; 
            }     
            let selectRows = this.$refs.grdDetail01.getSelectRowsData().length;    
            if (selectRows > 0)
              {
                  for (let i = 0; i < selectRows; i++) 
                  {
                        let pk = this.$refs.grdDetail01.getSelectRowsData()[i].TLG_HANDLING_PRICE_PK;
                        this.$refs.grdDetail01.setCellValue(colindex1,updateValue1,pk, 'TLG_HANDLING_PRICE_PK');
                                                  
                  } 
              }  
            else
              {
                for (let i = 0; i < this.$refs.grdDetail01.getDataSource().length; i++) 
                {                                                                            
                  let pk = this.$refs.grdDetail01.getDataSource()[i].TLG_HANDLING_PRICE_PK;
                  this.$refs.grdDetail01.setCellValue(colindex1,updateValue1,pk, 'TLG_HANDLING_PRICE_PK');                                                                                                        
                }                   
              }
            
        break;

        case "btnAgreeCF":    
          if (this.objClick == "btnSave") {
            this.$refs.grdDetail01.saveData();          
          } else if (this.objClick == "btnDelete") {
            this.$refs.grdDetail01.deleteRows();
          } 
          
          break;        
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

    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach(item => {
          let ccyIndex = 0 ; 
          let insertRow = {};                     
          insertRow.PK = this._uniqueID(); 
          if (this._hasValue(this.modelSearch.P_TCO_COMPANY_PK))
          {
            insertRow.TCO_COMPANY_PK = this.modelSearch.P_TCO_COMPANY_PK;
          }      
          else
          {
            insertRow.TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"] ; 
          }    
          if (this._hasValue(this.modelSearch.P_TCO_BUSPLACE_PK))
          {
            insertRow.TCO_BUSPLACE_PK = this.modelSearch.P_TCO_BUSPLACE_PK;
          }      
          else
          {
            insertRow.TCO_BUSPLACE_PK = this.dataList.lstBizCenter1[0]["PK"] ; 
          }
                                      
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;          
          
          insertRow.UOM = item.UOM;
          insertRow.HANDLING_PRICE =  0;
          if (this._hasValue(this.modelSet.lstCurrency02))
          {
            insertRow.CCY = this.modelSet.lstCurrency02;
          } 
          else if(this.dataList.lstCurrency02.length > 0)
          {
            insertRow.CCY = this.dataList.lstCurrency02[0]["CODE"];
          } 
         
          insertRow.APPLY_FROM =  null;   
          insertRow.APPLY_TO =  null;  
          insertRow.ACTIVE_YN =  "Y";   
        
          insertRow.TCS_ITEM_PK = item.TLG_IT_ITEM_PK;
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
      this.onChangeField("lstCompany1");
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
        this.modelSearch.P_TCO_BUSPLACE_PK = this.dataList.lstBizCenter1[0]["PK"];        
      }    
      this.$refs.grdDetail01.reRender(); 
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['LGCM0100','LGCM0130'],  this.user.TCO_COMPANY_PK  );
      this.dataList.lstCurrency01 = lstCommoncode[0];
      this.dataList.lstPriceType01 = lstCommoncode[1];   
      
      this.dataList.lstCurrency02 =  [...this.dataList.lstCurrency01];
      this.dataList.lstCurrency01.unshift({ CODE: "", NAME: "All" });                    
      this.modelSearch.lstCurrency01 = "";   
      if (this.dataList.lstCurrency02.length > 0) {
            this.modelSet.lstCurrency02 = this.dataList.lstCurrency02[0]["CODE"];
      }       
      
      this.dataList.lstPriceType02  = [...this.dataList.lstPriceType01];
      this.dataList.lstPriceType01.unshift({ CODE: "", NAME: "All" });
      if (this.dataList.lstPriceType01.length > 0) {
            this.modelSearch.lstPriceType01 = this.dataList.lstPriceType01[0]["CODE"];
          }  
     if (this.dataList.lstPriceType02.length > 0) {
            this.modelSet.lstPriceType02 = this.dataList.lstPriceType02[0]["CODE"];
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
