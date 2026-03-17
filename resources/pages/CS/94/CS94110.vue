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
                        <v-col md="3" class="pt-3">
                          <BaseSelect
                              :label="$t('company')"
                              v-model="modelSearch.P_TCO_COMPANY_PK"
                              :lstData="dataList.lstCompany1"
                              item-text="TEXT"
                              item-value="PK"
                          />                               
                        </v-col>
                        <v-col md="3" class="pt-3">
                          <BaseSelect
                              :label="$t('biz_center')"
                              v-model="modelSearch.P_TCO_BUSPLACE_PK"
                              :lstData="dataList.lstBizCenter1"
                              item-text="TEXT"
                              item-value="PK"
                          />                                
                        </v-col>
                        <v-col md="1"  class="pt-3">
                          <BaseDatePicker :label="$t('apply_from_from')" v-model="modelSearch.P_APPLY_FROM_FR" />                                                                 
                        </v-col>
                        <v-col md="1"  class="pt-3">
                          <BaseDatePicker :label="$t('apply_from_to')" v-model="modelSearch.P_APPLY_FROM_TO" />                                               
                        </v-col>
                        <v-col md="1"  class="pt-3">
                          <BaseDatePicker :label="$t('apply_to_from')" v-model="modelSearch.P_APPLY_TO_FR" />
                        </v-col>
                        <v-col md="1"  class="pt-3">
                          <BaseDatePicker :label="$t('apply_to_to')" v-model="modelSearch.P_APPLY_TO_TO" />                                                                                   
                        </v-col>                       
                     
                        <v-col md="2" class="pt-3">
                            <BaseSelect
                                  :label="$t('active_yn')"
                                  v-model="modelSearch.P_ACTIVE_YN"
                                  :lstData="dataList.lstYesNo1"
                                  item-text="NAME"
                                  item-value="CODE"
                              />                              
                          </v-col>   
                    </v-row>   
                    <v-row align="center" justify="space-between" > 
                    <v-col md="3" class="pt-0">
                      <BaseInput v-model="modelSearch.txtPartnerName01" :label="$t('consignor')" readonly
                      @keyPressEnter="onClickButton('btnSearch')" 
                      > 
                        <template v-slot:append>
                            <BaseButton icon_type="reset" onlyIcon :disabled="false" @onclick="onClearDeliTo" />           
                            <BaseButton icon_type="find" onlyIcon :disabled="false" @onclick="onClickLabel('CUSTOMER01')" />
                        </template>                           
                      </BaseInput>
                    </v-col>                                                                                    
                       
                      <v-col md="9" class="pt-0">                      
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
                              :label="$t('active_yn')"
                              v-model="modelSet.P_ACTIVE_YN"
                              :lstData="dataList.lstYesNo2"
                              item-text="NAME"
                              item-value="CODE"
                            />                             
                          </v-col>                                                                  
                          <v-col md="2" class="pt-3">
                            <BaseDatePicker :label="$t('apply_date')" v-model="modelSet.P_DATE_APPLY" default />                                         
                          </v-col>    
                          <v-col md="1" class="pt-3">  
                            <v-row justify="end" class="mr-1"> 
                              <BaseButton icon_type="move_down" :btn_text="$t('set_data')" :disabled="isProcessing" @onclick="onClickButton('btnSetData')"/>                                                                                              
                             </v-row> 
                          </v-col>
                           <v-col md="2" class="pt-3"  align="center">
                            <i style="color:red; ">{{$t('rows')}} : {{this.returnRows }}  </i>    
                          </v-col>
                          <v-col md="3" class="pt-3">  
                              <v-row justify="end" class="mr-1"> 
                                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>                                   
                                  <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="isProcessing" @onclick="onClickButton('btnAddNew')"/>                                                                                
                                  <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSave')"/>
                                  <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"  @onclick="onClickButton('btnDelete')"/>
                              </v-row>                                                                                                  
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
                    sel_procedure="CW_SEL_CS94110_1_NOCACHE"
                    upd_procedure="CW_UPD_CS94110_1"
                    select_mode="Multiple"
                    :auto_load="false"
                    :max_height="limitHeight"
                    @setDataSource="onAfterLoad"
                    :filter_paras="[
                          this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_TCO_BUSPLACE_PK,
                          this.modelSearch.P_TCO_BUSPARTNER_PK,
                          this.modelSearch.P_APPLY_FROM_FR,
                          this.modelSearch.P_APPLY_FROM_TO,
                          this.modelSearch.P_APPLY_TO_FR,
                          this.modelSearch.P_APPLY_TO_TO,                       
                          this.modelSearch.P_ACTIVE_YN, 
                      ]"                   
                    :update_paras="[
                        'PK','TCO_COMPANY_PK','TCO_BUSPLACE_PK','TCO_BUSPARTNER_PK','PARTNER_ID','PARTNER_NAME','BARCODE_TYPE','UOM_F','UOM_T','UOM_RATE',
                        'QTY_F','QTY_T','QTY_D_F','QTY_D_T','APPLY_FROM_DT','APPLY_TO_DT','ACTIVE_YN','DESCRIPTION',
                        'ATT_01_F','ATT_01_T','ATT_02_F','ATT_02_T','ATT_03_F','ATT_03_T','ATT_04_F','ATT_04_T','ATT_05_F','ATT_05_T',
                        'ATT_06_F','ATT_06_T','ATT_07_F','ATT_07_T','ATT_08_F','ATT_08_T','ATT_09_F','ATT_09_T'                                            
                      ]"
                  :header="[  
                    {dataField: 'TCO_COMPANY_PK',caption: this.$t('company'), allowEditing: false, width: 200, fixed: true,
                      lookup: { dataSource: this.dataList.lstCompany1, displayExpr:'TEXT', valueExpr: 'PK' } 
                    }, 
                    {dataField: 'TCO_BUSPLACE_PK',caption: this.$t('biz_center'), allowEditing: false, width: 200,
                      lookup: { dataSource: this.dataList.lstBizCenter1, displayExpr:'TEXT', valueExpr: 'PK' } 
                    },  
                    {dataField: 'TCO_BUSPARTNER_PK',caption: this.$t('consignor_id'), allowEditing: false, visible: false },                                            
                    {dataField: 'PARTNER_ID',caption: this.$t('consignor_id'), allowEditing: false, visible: false }, 
                    {dataField: 'PARTNER_NAME',caption: this.$t('consignor_name'), allowEditing: false, width: 200 }, 
                    {dataField: 'BARCODE_TYPE',caption: this.$t('barcode_type'), allowEditing: true,
                      lookup: { dataSource: this.dataList.lstBarcodeType, displayExpr:'NAME', valueExpr: 'CODE' }  
                    }, 
                    {dataField: 'UOM_F',caption: this.$t('uom_f'), allowEditing: true,  width: 80, formatFloat:'0' }, 
                    {dataField: 'UOM_T',caption: this.$t('uom_t'), allowEditing: true,  width: 80, formatFloat:'0' }, 
                    {dataField: 'UOM_RATE',caption: this.$t('uom_rate'), allowEditing: true,  width: 80, formatFloat:'10' }, 
                    {dataField: 'QTY_F',caption: this.$t('qty_f'), allowEditing: true,  width: 80, formatFloat:'0' }, 
                    {dataField: 'QTY_T',caption: this.$t('qty_t'), allowEditing: true,  width: 80, formatFloat:'0' }, 
                    {dataField: 'QTY_D_F',caption: this.$t('qty_d_f'), allowEditing: true,  width: 80, formatFloat:'0' }, 
                    {dataField: 'QTY_D_T',caption: this.$t('qty_d_t'), allowEditing: true,  width: 80, formatFloat:'0' }, 
                    {dataField: 'APPLY_FROM_DT',caption: this.$t('apply_from_date'), allowEditing: true, width: 100, dataType:'date' },                                                                      
                    {dataField: 'APPLY_TO_DT',caption: this.$t('apply_to_date'), allowEditing: true, width: 100, dataType:'date' },  
                    {dataField: 'ACTIVE_YN',caption: this.$t('active_yn'), allowEditing: true, dataType: 'checkbox'},                                                                       
                    {dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: true },
                    {dataField: 'ATT_01_F',caption: this.$t('att_01_f'), allowEditing: true,  width: 80, formatFloat:'0' }, 
                    {dataField: 'ATT_01_T',caption: this.$t('att_01_t'), allowEditing: true,  width: 80, formatFloat:'0' }, 
                    {dataField: 'ATT_02_F',caption: this.$t('att_02_f'), allowEditing: true,  width: 80, formatFloat:'0' }, 
                    {dataField: 'ATT_02_T',caption: this.$t('att_02_t'), allowEditing: true,  width: 80, formatFloat:'0' },
                    {dataField: 'ATT_03_F',caption: this.$t('att_03_f'), allowEditing: true,  width: 80, formatFloat:'0' }, 
                    {dataField: 'ATT_03_T',caption: this.$t('att_03_t'), allowEditing: true,  width: 80, formatFloat:'0' },
                    {dataField: 'ATT_04_F',caption: this.$t('att_04_f'), allowEditing: true,  width: 80, formatFloat:'0' }, 
                    {dataField: 'ATT_04_T',caption: this.$t('att_04_t'), allowEditing: true,  width: 80, formatFloat:'0' },
                    {dataField: 'ATT_05_F',caption: this.$t('att_05_f'), allowEditing: true,  width: 80, formatFloat:'0' }, 
                    {dataField: 'ATT_05_T',caption: this.$t('att_05_t'), allowEditing: true,  width: 80, formatFloat:'0' },
                    {dataField: 'ATT_06_F',caption: this.$t('att_06_f'), allowEditing: true,  width: 80, formatFloat:'0' }, 
                    {dataField: 'ATT_06_T',caption: this.$t('att_06_t'), allowEditing: true,  width: 80, formatFloat:'0' },
                    {dataField: 'ATT_07_F',caption: this.$t('att_07_f'), allowEditing: true,  width: 80, formatFloat:'0' }, 
                    {dataField: 'ATT_07_T',caption: this.$t('att_07_t'), allowEditing: true,  width: 80, formatFloat:'0' },
                    {dataField: 'ATT_08_F',caption: this.$t('att_08_f'), allowEditing: true,  width: 80, formatFloat:'0' }, 
                    {dataField: 'ATT_08_T',caption: this.$t('att_08_t'), allowEditing: true,  width: 80, formatFloat:'0' },
                    {dataField: 'ATT_09_F',caption: this.$t('att_09_f'), allowEditing: true,  width: 80, formatFloat:'0' }, 
                    {dataField: 'ATT_09_T',caption: this.$t('att_09_t'), allowEditing: true,  width: 80, formatFloat:'0' },
                    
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
   
  </v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import PartnerDialog from '@/components/dialog/CWPartnerDialog';


export default {
  layout: "default",
  middleware: "user",

  components: {

    'partner-dialog' : PartnerDialog,
    ConfirmDialog,
    AlertDialog
  },
  data: () => ({
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],      
      lstYesNo1: [],
      lstYesNo2: [],
      lstBarcodeType: [],      
      lstCurrency02: [],  
      lstUOM: [],
      selectList:[],
      selectedDatas:[]
    },
    selectedTab: "1",
    CustomerType: "",
    chkCheckAll1: false,
       
    modelSet: {        
      P_ACTIVE_YN:"",        
      P_DATE_APPLY: "",
    },
    modelSearch:{
      txtPartnerName01:"",
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_TCO_BUSPARTNER_PK: "",
      P_APPLY_FROM_FR: "",
      P_APPLY_FROM_TO: "",
      P_APPLY_TO_FR: "",
      P_APPLY_TO_TO: "",     
      P_ACTIVE_YN: ""
    },
    returnRows: 0,
    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.dataList.lstYesNo1 = [{CODE: "", NAME: ""}, {CODE: "Y", NAME: this.$t("yes")}, {CODE: "N", NAME: this.$t("no")}];
    this.dataList.lstYesNo2 = [{CODE: "Y", NAME: this.$t("yes")}, {CODE: "N", NAME: this.$t("no")}];
    this.dataList.lstColumns = [{CODE: "ACTIVE_YN", NAME: this.$t("active_yn")}, {CODE: "APPLY_FROM_DT", NAME: this.$t("apply_from_date")}, {CODE: "APPLY_TO_DT", NAME: this.$t("apply_to_date")}];
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
       
    //this.CW_LST_CS10040(["ITEMGROUP", "", this.user.PK]);
    this.getListCodes();
    // this.modelSearch.P_APPLY_FROM_FR = null;
    // this.modelSearch.P_APPLY_FROM_TO = null;
    // this.modelSearch.P_APPLY_TO_FR = null;
    // this.modelSearch.P_APPLY_TO_TO = null;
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
    onAfterLoad()
    {
      this.returnRows = this.$refs.grdDetail01.getDataSource().length;
    },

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
          this.$refs.delitoDialog.txtExpired_Date_YN = '';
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
           if (!this._hasValue(this.modelSearch.P_TCO_BUSPARTNER_PK) || !this._hasValue(this.modelSearch.P_TCO_BUSPLACE_PK))
           {
             this.showNotification("danger", this.$t("pls_choose_consignor_first"), "");
             return;
           }
           this.onAddNew();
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
            let updateValue1 = "";
           let colindex1 = this.modelSet.lstColumns;
            switch(this.modelSet.lstColumns)
            {              
              case "ACTIVE_YN":
                  updateValue1 = this.modelSet.P_ACTIVE_YN;
              break;              
            
              case "APPLY_FROM_DT":                  
              case "APPLY_TO_DT":
                  updateValue1 = this.modelSet.P_DATE_APPLY;
              break;
            }
            
            let selectRows = this.$refs.grdDetail01.getSelectRowsData().length;    
            if (selectRows > 0)
              {
                  for (let i = 0; i < selectRows; i++) 
                  {
                        let pk = this.$refs.grdDetail01.getSelectRowsData()[i].PK;
                        this.$refs.grdDetail01.setCellValue(colindex1,updateValue1,pk);                                                    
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

    onAddNew() {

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
          insertRow.PARTNER_NAME = this.modelSearch.txtPartnerName01;                     
          insertRow.BARCODE_TYPE = this.dataList.lstBarcodeType[0]["CODE"] ;                            
          insertRow.UOM_F = 1;
          insertRow.UOM_T = 1;    
          insertRow.UOM_RATE =  1;
          insertRow.APPLY_FROM_DT =  this._CurrentDate("");   
          insertRow.APPLY_TO_DT =  null;  
          insertRow.ACTIVE_YN = 'Y';     
          insertRow.DESCRIPTION =  "";   
          insertRow.TCO_BUSPARTNER_PK = this.modelSearch.P_TCO_BUSPARTNER_PK;          
          this.$refs.grdDetail01.addRowStruct(insertRow); 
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
        let lstCommoncode = await this._getCommonCode2( ['CS0041'],  this.user.TCO_COMPANY_PK  );
        this.dataList.lstBarcodeType = lstCommoncode[0];
    
    },
    /*NOTE: */
    async CW_LST_CS10040(_param) {
      const dso = {
        type: "list",
        selpro: "CW_LST_CS10040",
        para: _param
      };
      switch (_param[0]) {
        case "PRICETYPE":
          this.dataList.lstYesNo1 = await this._dsoCall(dso, "select", false);
          this.dataList.lstYesNo2  = [...this.dataList.lstYesNo1];
          this.dataList.lstYesNo1.unshift({ CODE: "", NAME: "All" });
          if (this.dataList.lstYesNo1.length > 0) {
            this.modelSearch.lstYesNo1 = this.dataList.lstYesNo1[0]["CODE"];
          }  
          if (this.dataList.lstYesNo2.length > 0) {
            this.modelSet.P_ACTIVE_YN = this.dataList.lstYesNo2[0]["CODE"];
          }          
          break;
                  
        case "UOM":
          this.dataList.lstUOM = await this._dsoCall(dso, "select", false);                         
          if (this.dataList.lstUOM.length > 0) {
               this.modelSet.lstUOM = this.dataList.lstUOM[0]["CODE"];
           }
          break;
                      
        case "CCY":
          this.dataList.lstBarcodeType = await this._dsoCall(dso, "select", false);
          this.dataList.lstCurrency02 =  [...this.dataList.lstBarcodeType];
          this.dataList.lstBarcodeType.unshift({ CODE: "", NAME: "All" });                    
          this.modelSearch.lstBarcodeType = "";   
          if (this.dataList.lstTransType02.length > 0) {
            this.modelSet.lstCurrency02 = this.dataList.lstCurrency02[0]["CODE"];
          }          
          break;
        case "COLUMNS":
          this.dataList.lstColumns = await this._dsoCall(dso, "select", false);                             
           if (this.dataList.lstColumns.length > 0) {
            this.modelSet.lstColumns = this.dataList.lstColumns[0]["CODE"];
          }         
          break;   
         case "ITEMGROUP":
          this.dataList.lstItemGroup01 = await this._dsoCall(dso, "select", false);
          this.dataList.lstItemGroup01.unshift({ CODE: "", NAME: "All" });                                     
           if (this.dataList.lstItemGroup01.length > 0) {
            this.modelSearch.lstItemGroup01 = this.dataList.lstItemGroup01[0]["CODE"];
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
