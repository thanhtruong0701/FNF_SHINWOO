<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-dialog id="mapping_supplier_warehouse" max-width="1200" v-model="dialogIsShow"> 
      <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('mapping_supplier_warehouse') }}
         <v-spacer></v-spacer>
         <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
        <v-card-text class="pa-0">
          <v-container>
    
            <v-row no-gutters>
              <v-col md="12">
                    
                <v-card class="pa-2 py-0 rounded" outlined tile>

                  <v-row align="center" justify="space-between" > 
                    <v-col md="2" class="pt-3">
                          <BaseSelect
                              :label="$t('company')"
                              v-model="modelSearch.P_TCO_COMPANY_PK"
                              :lstData="dataList.lstCompany"
                              item-text="TEXT"
                              item-value="PK"
                          />                               
                        </v-col>
                    <v-col md="3" class="pt-0">
                      <BaseInput v-model="modelSearch.txtPartnerName01" :label="$t('consignor')" readonly> 
                        <template v-slot:append>
                            <BaseButton icon_type="reset" onlyIcon :disabled="false" @onclick="onClearDeliTo" />           
                            <BaseButton icon_type="find" onlyIcon :disabled="false" @onclick="onClickLabel('CUSTOMER01')" />
                        </template>                           
                      </BaseInput>
                    </v-col>                                                      
                    <v-col md="2" class="pt-0">
                      <BaseSelect
                            :label="$t('warehouse')"
                            v-model="modelSearch.P_TLG_IN_WAREHOUSE_PK"
                            :lstData="dataList.lstWareHouse"
                            item-text="NAME"
                            item-value="CODE"
                        />                          
                    </v-col>   
                    <v-col md="5" class="pt-0">      
                      <v-row justify="end" class="mr-1"> 
                                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>                                   
                                <BaseButton icon_type="add_new" :btn_text="$t('new')" :disabled="isProcessing" @onclick="onClickButton('btnAddNew')"/>                                                                                
                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSave')"/>
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"  @onclick="onClickButton('btnDelete')"/>
                            </v-row>                   
                    </v-col>                                                                
                  </v-row>                    
                </v-card>                
                                
                <v-row align="center" justify="space-between" class="pa-0">
                  <v-col cols="12" class="pt-0">
                    <DataGridView
                      column-resizing-mode="widget"
                      ref="grdDetail01"                   
                      sel_procedure="CW_SEL_5030200_POP01_1_NOCACHE"
                      upd_procedure="CW_UPD_5030200_POP01_1"
                      select_mode="Multiple"
                      :auto_load="false"
                      :max_height="limitHeight"
                      @setDataSource="onAfterLoad"
                      :filter_paras="[
                            this.modelSearch.P_TCO_COMPANY_PK,                          
                            this.modelSearch.P_TCO_BUSPARTNER_PK,                           
                            this.modelSearch.P_TLG_IN_WAREHOUSE_PK  
                        ]"                   
                      :update_paras="[
                          'PK',
                          'TCO_COMPANY_PK',
                          'TCO_BUSPARTNER_PK',
                          'PARTNER_ID',
                          'PARTNER_NAME',
                          'P_TLG_IN_WAREHOUSE_PK'                         
                        ]"
                    :header="[  
                      {dataField: 'TCO_COMPANY_PK',caption: this.$t('company'), allowEditing: false, width: 200, 
                      lookup: { dataSource: this.dataList.lstCompany , displayExpr:'TEXT', valueExpr: 'PK' } 
                      
                      }, 
                                                                 
                      {dataField: 'PARTNER_ID',caption: this.$t('consignor_id'), allowEditing: false, visible: false }, 
                      {dataField: 'PARTNER_NAME',caption: this.$t('consignor_name'), allowEditing: false }, 
                      {dataField: 'P_TLG_IN_WAREHOUSE_PK',caption: this.$t('biz_center'), allowEditing: false,
                        lookup: { dataSource: this.dataList.lstWareHouse , displayExpr:'TEXT', valueExpr: 'PK' } 
                      },                                                      
                    ]"           
                    />
                  </v-col>
                </v-row>                        
              </v-col>
            </v-row>
           
           </v-container>   
        </v-card-text>
      </v-card>  
    </v-dialog>  
       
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
    dialogIsShow: false,

    dataList: {    
      lstCompany: [],
      lstWareHouse: []   
    },
       
    modelSet: {        
      P_ACTIVE_YN:"",        
      P_DATE_APPLY: "",
    },
    modelSearch:{
      txtPartnerName01:"",
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPARTNER_PK: "",    
      P_TLG_IN_WAREHOUSE_PK: "",
    },
    returnRows: 0,
    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
          
   // this.CW_LST_CS10040(["ITEMGROUP", "", this.user.PK]);
    //this.getListCodes();
    // this.modelSearch.P_APPLY_FROM_FR = null;
    // this.modelSearch.P_APPLY_FROM_TO = null;
    // this.modelSearch.P_APPLY_TO_FR = null;
    // this.modelSearch.P_APPLY_TO_TO = null;
  },


  watch: {
   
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

   
    onClickLabel(obj){
      if(this.isPopYN)
      {
        return
      }
      switch(obj){
        case 'CUSTOMER01':
          this.CustomerType = obj;
          this.$refs.delitoDialog.txtExpired_Date_YN = 'Y';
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
           this.$refs.refFreeItemDialog.dataGrid1 = [];
           this.$refs.refFreeItemDialog.dataGrid2 = [];
           this.$refs.refFreeItemDialog.P_TCO_BUSPARTNER_PK = this.modelSearch.P_TCO_BUSPARTNER_PK;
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
        case "lstCompany":
          this.LG_SEL_WMS_BIZ([
            this.modelSearch.P_TCO_COMPANY_PK
          ]);
          break;         
      }
    },

    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach(item => {
          let insertRow = {};                     
          insertRow.PK = this._uniqueID(); 
          if (this._hasValue(this.modelSearch.P_TCO_COMPANY_PK))
          {
            insertRow.TCO_COMPANY_PK = this.modelSearch.P_TCO_COMPANY_PK;
          }      
          else
          {
            insertRow.TCO_COMPANY_PK = this.dataList.lstCompany[0]["PK"] ; 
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
          insertRow.GRP_NM = item.GRP_NM;                              
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;    
          insertRow.EXPIRE_DAYS =  0;
          insertRow.APPLY_FROM_DT =  null;   
          insertRow.APPLY_TO_DT =  null;  
          insertRow.ACTIVE_YN = 'Y';     
          insertRow.DESCRIPTION =  "";   
          insertRow.TCO_BUSPARTNER_PK = this.modelSearch.P_TCO_BUSPARTNER_PK;
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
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
      this.dataList.lstCompany = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstCompany.length > 0) {
        this.modelSearch.P_TCO_COMPANY_PK = this.dataList.lstCompany[0]["PK"];        
      }
      this.onChangeField("lstCompany");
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
    //   let lstCommoncode = await this._getCommonCode2( ['LGCM0100','LGCM0130'],  this.user.TCO_COMPANY_PK  );
    //   this.dataList.lstCurrency01 = lstCommoncode[0];
    //   this.dataList.lstYesNo1 = lstCommoncode[1];   
      
    //   this.dataList.lstCurrency02 =  [...this.dataList.lstCurrency01];
    //   this.dataList.lstCurrency01.unshift({ CODE: "", NAME: "All" });                    
    //   this.modelSearch.lstCurrency01 = "";   
    //   if (this.dataList.lstCurrency02.length > 0) {
    //         this.modelSet.lstCurrency02 = this.dataList.lstCurrency02[0]["CODE"];
    //   }       
      
    //   this.dataList.lstYesNo2  = [...this.dataList.lstYesNo1];
    //   this.dataList.lstYesNo1.unshift({ CODE: "", NAME: "All" });
    //   if (this.dataList.lstYesNo1.length > 0) {
    //         this.modelSearch.lstYesNo1 = this.dataList.lstYesNo1[0]["CODE"];
    //       }  
    //  if (this.dataList.lstYesNo2.length > 0) {
    //         this.modelSet.P_ACTIVE_YN = this.dataList.lstYesNo2[0]["CODE"];
    //       }     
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
          this.dataList.lstCurrency01 = await this._dsoCall(dso, "select", false);
          this.dataList.lstCurrency02 =  [...this.dataList.lstCurrency01];
          this.dataList.lstCurrency01.unshift({ CODE: "", NAME: "All" });                    
          this.modelSearch.lstCurrency01 = "";   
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
          this.dataList.lstWareHouse = await this._dsoCall(dso, "select", false);
          this.dataList.lstWareHouse.unshift({ CODE: "", NAME: "All" });                                     
           if (this.dataList.lstWareHouse.length > 0) {
            this.modelSearch.lstWareHouse = this.dataList.lstWareHouse[0]["CODE"];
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
