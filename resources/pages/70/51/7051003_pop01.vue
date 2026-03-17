<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-dialog id="view_detail_01" max-width="1500" v-model="dialogIsShow"> 
      <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('view_detail_01') }}
         <v-spacer></v-spacer>
         <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
        <v-card-text class="pa-0">
          <v-container>   

                             
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"                   
                    sel_procedure="LG_SEL_7051003_01_1"
                    upd_procedure=""
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    @setDataSource="onAfterLoad"                     
                    :filter_paras="[
                          this.modelSearch.P_WH,
                          this.modelSearch.P_STOCK_DT,
                          this.modelSearch.P_TYPE_DATE,
                          this.modelSearch.P_ROW,
                          this.modelSearch.P_COL,
                          this.modelSearch.P_OPTION                                                
                      ]"                   
                    :update_paras="[
                       
                      ]"
                     
                  :header="[     
                    {dataField: 'TR_DATE',caption: this.$t('slip_date'), allowEditing: false,dataType:'date' }, 
                    {dataField: 'SLIP_NO',caption: this.$t('slip_no'), allowEditing: false },
                    {dataField: 'TABLE_NAME',caption: this.$t('related_table'), allowEditing: false},                                                                      
                    {dataField: 'CRT_BY',caption: this.$t('crt_by'), allowEditing: false },  
                    
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false }, 
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },       
                                    
                    
                    {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, formatFloat:'0', summaryType: 'sum' }, 
                    {dataField: 'AMOUNT',caption: this.$t('amount'), allowEditing: false, formatFloat:'0', summaryType: 'sum' },  
                    {dataField: 'PARTNER_NAME',caption: this.$t('customer'), allowEditing: false },
                    
                    {dataField: 'DESCRIPTION',caption: this.$t('description'), allowEditing: false }                                                        
                  ]"           
                  />
                </v-col>
              </v-row>
          </v-container>   
        </v-card-text>
      </v-card>  
    </v-dialog> 
       
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
  
  <GwLoading :visible="showLoading" />   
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
    showLoading: false,
    dialogIsShow: false,
    dataList: {
      lstStatus:[],
      selectedDatas:[]
    },
    selectedTab: "1",
    CustomerType: "",
    chkCheckAll1: false,
  
    modelSearch:{
      
      P_WH: "",
      P_STOCK_DT: "",
      P_TYPE_DATE: "",    
      P_ROW: "",
      P_COL: "",
      P_OPTION: ""
    },

    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    //this.dataList.lstStatus = [{CODE: '', NAME: this.$t('all')},{CODE: '1', NAME: this.$t('save')}, {CODE: '3', NAME: this.$t('approve')}, {CODE: '4', NAME: this.$t('cancel')}];
   
    //this.getListCodes();
   
  },


  watch: {
    dialogIsShow(val)
    {
      if (val)
      {
        this.$nextTick(() => {
          this.showLoading = true;
          this.$refs.grdDetail01.loadData(); 
        });    
      }
      else
      {
          try{
              this.$refs.grdDetail01.Clear(); 
          }
          catch
          {

          }
      }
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
      return this.windowHeight * 0.75;
    }
  },
  methods: {

     onAfterLoad()
        {
        this.showLoading = false;
        },
    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.showLoading = true;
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
