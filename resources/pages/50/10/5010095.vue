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
                        <v-col md="2"  class="pt-3">
                           <BaseDatePicker v-model="modelSearch.P_FROM_DT" :label="$t('gd_date_from')" start />                                                                        
                        </v-col>
                        <v-col md="2"  class="pt-3">
                          <BaseDatePicker v-model="modelSearch.P_TO_DT" :label="$t('gd_date_to')"  default  />                                                  
                        </v-col>
                        <v-col md="1" class="pt-3">
                          <BaseSelect
                            :label="$t('status')"
                            v-model="modelSearch.P_STATUS"
                            :lstData="dataList.lstStatus"
                            item-text="NAME"
                            item-value="CODE"                            
                          />                             
                        </v-col>
                        <v-col md="2" class="pt-3">
                          <BaseInput v-model="modelSearch.P_CUSTOMER" :label="$t('customer')" />
                        
                        </v-col> 
                        <v-col md="2" class="pt-3">
                          <BaseInput v-model="modelSearch.P_SLIP_NO" :label="$t('slip_ref_no')" />                        
                        </v-col> 
                        <v-col md="2" class="pt-3">
                          <BaseInput v-model="modelSearch.P_ITEM_SEARCH" :label="$t('item')" />                        
                        </v-col>
                        <v-col md="1" class="pt-3">  
                              <v-row justify="end" class="mr-1"> 
                                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>                                   
                                 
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
                    sel_procedure="LG_SEL_5010095_JH_1"
                    upd_procedure=""
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                   
                    :filter_paras="[
                          this.modelSearch.P_FROM_DT,
                          this.modelSearch.P_TO_DT,
                          this.modelSearch.P_STATUS,
                          this.modelSearch.P_CUSTOMER,
                          this.modelSearch.P_SLIP_NO,
                          this.modelSearch.P_ITEM_SEARCH    
                                                
                      ]"                   
                    :update_paras="[
                       
                      ]"
                     
                  :header="[  
                    {dataField: 'SLIP_NO',caption: this.$t('slip_no'), allowEditing: false, allowMerge: true }, 
                    {dataField: 'STATUS',caption: this.$t('status'), allowEditing: false },   
                    {dataField: 'ACTION_DATE',caption: this.$t('action_date'), allowEditing: false}, 
                    {dataField: 'OUT_DATE',caption: this.$t('gd_date'), allowEditing: false,dataType:'date' },
                    {dataField: 'PARTNER_NAME',caption: this.$t('customer'), allowEditing: false },
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false }, 
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },       

                    {dataField: 'OUT_QTY',caption: this.$t('qty'), allowEditing: false, formatFloat:'0' }, 
                    {dataField: 'UNIT_PRICE',caption: this.$t('unit_price'), allowEditing: false, formatFloat:'0' }, 
                    {dataField: 'UPDATE_UNIT_PRICE',caption: this.$t('update_unit_price'), allowEditing: false, formatFloat:'0' },
                    {dataField: 'ITEM_AMOUNT',caption: this.$t('amount'), allowEditing: false, formatFloat:'0' },  
                    {dataField: 'PRINT_YN',caption: this.$t('print_yn'), allowEditing: false},                    
                   
                    {dataField: 'CREATE_DATE',caption: this.$t('create_date'), allowEditing: false},                                                                      
                    {dataField: 'CRT_BY',caption: this.$t('crt_by'), allowEditing: false },  
                    {dataField: 'MODIFY_DATE',caption: this.$t('modify_date'), allowEditing: false},                                                                      
                    {dataField: 'MOD_BY',caption: this.$t('mod_by'), allowEditing: false },  
                    {dataField: 'DESCRIPTION',caption: this.$t('description'), allowEditing: false },                                                        
                    {dataField: 'CANCEL_CAUSE',caption: this.$t('cancel_cause'), allowEditing: false }                                                        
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
  
    
  </v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";



export default {
  layout: "default",
  middleware: "user",

  components: {
    ConfirmDialog,
    AlertDialog
  },
  data: () => ({
    dataList: {
      lstStatus:[],
      selectedDatas:[]
    },
    selectedTab: "1",
    CustomerType: "",
    chkCheckAll1: false,
  
    modelSearch:{
      
      P_FROM_DT: "",
      P_TO_DT: "",
      P_APPLY_TO_FR: "",
      P_APPLY_TO_TO: "",      
      P_STATUS: "",
      P_CUSTOMER: "",
      P_SLIP_NO: "",
      P_ITEM_SEARCH: ""
    },

    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.dataList.lstStatus = [{CODE: '', NAME: this.$t('all')},{CODE: '1', NAME: this.$t('save')}, {CODE: '3', NAME: this.$t('approve')}, {CODE: '4', NAME: this.$t('cancel')}];
   
    //this.getListCodes();
   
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
      return this.windowHeight * 0.75;
    }
  },
  methods: {

   
    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdDetail01.loadData();        
          break;       
        case "btnAddNew":         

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

        case "btnAgreeCF":    
          if (this.objClick == "btnSave") {
            this.$refs.grdDetail01.saveData();          
          } else if (this.objClick == "btnDelete") {
            this.$refs.grdDetail01.deleteRows();
          } 
          
          break;        
      }
    },

     /*NOTE: */
    

    onEndEditGrid(e) {     
    },
  

    async getListCodes() {
    //   let lstCommoncode = await this._getCommonCode2( ['LGCM0100','LGCM0130'],  this.user.TCO_COMPANY_PK  );
    //   this.dataList.lstCurrency01 = lstCommoncode[0];
    //   this.dataList.lstPriceType01 = lstCommoncode[1];   
      
    //   this.dataList.lstCurrency02 =  [...this.dataList.lstCurrency01];
    //   this.dataList.lstCurrency01.unshift({ CODE: "", NAME: "All" });                    
    //   this.modelSearch.lstCurrency01 = "";   
    //   if (this.dataList.lstCurrency02.length > 0) {
    //         this.modelSet.lstCurrency02 = this.dataList.lstCurrency02[0]["CODE"];
    //   }       
      
    //   this.dataList.lstPriceType02  = [...this.dataList.lstPriceType01];
    //   this.dataList.lstPriceType01.unshift({ CODE: "", NAME: "All" });
    //   if (this.dataList.lstPriceType01.length > 0) {
    //         this.modelSearch.lstPriceType01 = this.dataList.lstPriceType01[0]["CODE"];
    //       }  
    //  if (this.dataList.lstPriceType02.length > 0) {
    //         this.modelSet.lstPriceType02 = this.dataList.lstPriceType02[0]["CODE"];
    //       }     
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
