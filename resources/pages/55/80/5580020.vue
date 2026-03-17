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
                     <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch.P_TCO_COMPANY_PK"
                              :label="$t('company')"
                              :items="dataList.lstCompany1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstCompany1')"
                              dense
                              
                              hide-details
                          />
                        </v-col>
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch.P_TAC_ABPL_PK"
                              :label="$t('biz_center')"
                              :items="dataList.lstBizCenter1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstBizCenter1')"
                              dense
                              hide-details
                          />
                        </v-col>
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch.P_TLG_IN_STORAGE_PK"
                              :label="$t('storage')"
                              :items="dataList.lstStorage1"
                              item-value="PK"
                              item-text="TEXT"
                              dense
                              hide-details
                          />
                        </v-col>
                        <v-col md="2" class="pt-2">
                          <v-text-field
                            v-model="modelSearch.P_LOCATION"
                            :label="$t('location')"                   
                            clearable
                            dense
                            hide-details
                          />
                        </v-col>   
                        <v-col md="1"  class="pt-2">
                          <v-select
                              v-model="modelSearch.P_EXP_STATUS"
                              :label="$t('expired_status')"
                              :items="dataList.lstExpStatus1"
                              item-value="CODE"
                              item-text="NAME"
                              dense
                              hide-details
                          />                                                                       
                        </v-col>                                           
                        <v-col md="3" class="pt-0" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>
                            <BaseButton icon_type="print" :btn_text="$t('print')" v-show="false" :disabled="isProcessing"  @onclick="onClickButton('btnPrint')"  />
                          </v-row>                                         
                        </v-col>                                          
                      </v-row>
                     <v-row class="pt-1" align="center" justify="space-between" >                        
                       <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch.P_CONSIGNOR"
                            :label="$t('consignor')"                   
                            clearable
                            dense
                            hide-details
                          />
                        </v-col>                          
                        <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch.P_RO_NO"
                            :label="$t('ro_no')"                   
                            clearable
                            dense
                            hide-details
                          />
                        </v-col>                         
                        <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch.P_ITEM_SEARCH"
                            :label="$t('item')"                   
                            clearable
                            dense
                            hide-details
                          />
                        </v-col> 
                        <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch.P_LOT_NO"
                            :label="$t('lot_no')"                   
                            clearable
                            dense
                            hide-details
                          />
                        </v-col>                         
                        <v-col md="1"  class="pt-0">
                            <date-picker
                                      :inputValue="modelSearch.P_EXP_DATE_FROM"
                                      :label="$t('expired_date_from')"
                                      @returnValue="modelSearch.P_EXP_DATE_FROM = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                              ></date-picker>                                                          
                        </v-col>  
                        <v-col md="1"  class="pt-0">
                            <date-picker
                                      :inputValue="modelSearch.P_EXP_DATE_TO"
                                      :label="$t('expired_date_to')"
                                      @returnValue="modelSearch.P_EXP_DATE_TO = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                              ></date-picker>                                                          
                        </v-col>  
                        <v-col md="2" class="pt-2"  align="center">
                          <i style="color:red; ">{{$t('rows')}} : {{this.returnRows}}  </i>    
                        </v-col>                                                             
                     </v-row>                                                
                  </v-card>
                 
                </v-col>
              </v-row>              
              <v-row align="center" justify="space-between" class="pa-2">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"                   
                    sel_procedure="CW_SEL_5580020_1"
                    upd_procedure=""
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                   
                    :filter_paras="[
                          this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_TAC_ABPL_PK,
                          this.modelSearch.P_TLG_IN_STORAGE_PK,
                          this.modelSearch.P_LOCATION,
                          this.modelSearch.P_CONSIGNOR,
                          this.modelSearch.P_RO_NO,
                          this.modelSearch.P_ITEM_SEARCH,
                          this.modelSearch.P_LOT_NO,
                          this.modelSearch.P_EXP_STATUS,
                          this.modelSearch.P_EXP_DATE_FR,
                          this.modelSearch.P_EXP_DATE_TO   
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="[  
                    {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:'0' }, 
                    {dataField: 'EXPIRED_REMAIN_DAYS',caption: this.$t('biz_center'), allowEditing: false, formatFloat:'0' },                                              
                    {dataField: 'EXPIRED_STATUS',caption: this.$t('expired_status'), allowEditing: false },   
                    {dataField: 'STRG_NAME',caption: this.$t('storage_name'), allowEditing: false },   
                    {dataField: 'LOCATION_NAME',caption: this.$t('location_name'), allowEditing: false },  
                    {dataField: 'PARTNER_NAME',caption: this.$t('partner_name'), allowEditing: false },  
                    {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false },  
                    {dataField: 'PALLET_NO',caption: this.$t('pallet_no'), allowEditing: false },
                    {dataField: 'CATEROGY',caption: this.$t('category'), allowEditing: false },
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },
                    {dataField: 'UOM',caption: this.$t('unit'), allowEditing: false },
                    {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, formatFloat:'0' },
                    {dataField: 'P_COUNT',caption: this.$t('count'), allowEditing: false, formatFloat:'0' },
                    {dataField: 'QTY',caption: this.$t('qty_kg'), allowEditing: false, formatFloat:'0' },
                    {dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: false }, 
                    {dataField: 'EXPIRE_DATE',caption: this.$t('expire_date'), allowEditing: false, dataType:'date' }, 
                    {dataField: 'MANUFACT_DATE',caption: this.$t('manu_date'), allowEditing: false, dataType:'date' }                                                                      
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
import DateControlPicker from '@/components/control/DateControl';
import DatePicker from "@/components/control/DatePicker";
import DataGridView from "@/components/control/DataGridView";

export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    'date-control': DateControlPicker,
    DataGridView,
    ConfirmDialog,
    AlertDialog
  },
  data: () => ({
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstStorage1: [], 
      lstExpStatus1: [], 
      selectList:[],
      selectedDatas:[]
    },
    selectedTab: "1",
    CustomerType: "",
    returnRows: 0,   
    modelSearch:{
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "",
      P_TLG_IN_STORAGE_PK: "",
      P_LOCATION: "",      
      P_CONSIGNOR: "",
      P_RO_NO: "",
      P_ITEM_SEARCH: "",
      P_LOT_NO: "",
      P_EXP_STATUS: "",
      P_EXP_DATE_FR: "",
      P_EXP_DATE_TO: "",     
    },
  
    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    this.getListCodes();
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
      return this.windowHeight - 280;
    }
  },
  methods: {

    onAfterLoad()
    {
      this.returnRows = this.$refs.grdDetail01.getDataSource().length;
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
      }
    },

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdDetail01.loadData();        
          break;                          
        case "btnAgreeCF":    
          if (this.objClick == "btnSave") {
            this.$refs.grdDetail01.saveData();          
          } else if (this.objClick == "btnDelete") {
            this.$refs.grdDetail01.deleteRows2();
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
        case "lstBizCenter1":
          this.LG_GET_STORAGE_COMM2([
            this.modelSearch.P_TCO_COMPANY_PK, this.modelSearch.P_TAC_ABPL_PK
          ]);
          break;          
      }
    },

  /*NOTE: */
   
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
      this.dataList.lstBizCenter1.unshift({ PK: "", TEXT: "All" });
      if (this.dataList.lstBizCenter1.length > 0) {
        this.modelSearch.P_TAC_ABPL_PK = this.dataList.lstBizCenter1[0]["PK"];        
      }    
      this.onChangeField("lstBizCenter1");
    },
     /*NOTE: */
    async LG_GET_STORAGE_COMM2(_param) {
      const dso = {
        type: "list",
        selpro: "LG_GET_STORAGE_COMM2",
        para: _param,
      };
      this.dataList.lstStorage1 = await this._dsoCall(dso, "select", false);
      this.dataList.lstStorage1.unshift({ PK: "", TEXT: "All" });
      if (this.dataList.lstStorage1.length > 0) {
        this.modelSearch.P_TLG_IN_STORAGE_PK = this.dataList.lstStorage1[0]["PK"];        
      }    
      //this.$refs.grdDetail01.reRender(); 
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['CS0011'],  this.user.TCO_COMPANY_PK  );
      this.dataList.lstExpStatus1 = lstCommoncode[0];     
      this.dataList.lstExpStatus1.unshift({ CODE: "", NAME: "All" });          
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
          // if (this.dataList.lstUOM.length > 0) {
          //      this.modelSet.lstUOM = this.dataList.lstUOM[0]["CODE"];
          //  }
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
