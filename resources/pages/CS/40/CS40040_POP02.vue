<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-dialog id="Outgoing_Instruction" max-width="1400" v-model="dialogIsShow"> 
      <v-card >
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('outgoing_instruction_list') }}
         <v-spacer></v-spacer>
         <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
        <v-card-text class="pa-0">
          <v-container fluid class="px-3 py-3" v-resize="onResize">
            <v-row no-gutters>
              <v-col md="12">
                <v-card class="pa-2 pt-0">   
                  <v-row align="center" justify="space-between" no-gutters>               
                    <v-col md="12">
                      <v-card class="pa-2 py-0 rounded" outlined tile>
                        <v-row class="pt-0" align="center" justify="space-between" >
                            <v-col md="4" class="pt-2">
                              <v-select
                                  v-model="modelSearch.P_TCO_COMPANY_PK"
                                  :label="$t('company')"
                                  :items="dataList.lstCompany1"
                                  item-value="PK"
                                  item-text="TEXT"
                                  @change="onChangeField('lstCompany1')"
                                  readonly
                                  dense                                  
                                  hide-details
                              />
                            </v-col>
                            <v-col md="2" class="pt-2">
                              <v-select
                                  v-model="modelSearch.P_TCO_BUSPLACE_PK"
                                  :label="$t('biz_center')"
                                  :items="dataList.lstBizCenter1"                                  
                                  item-value="PK"
                                  item-text="TEXT"
                                  readonly
                                  dense                              
                                  hide-details
                              />
                            </v-col>
                          
                            <v-col md="2" class="pt-1"  align="center">
                              <i style="color:red; ">{{$t('rows')}} : {{this.returnRows}}  </i>    
                            </v-col>  
                            <v-col md="4" class="pt-0" align="right" justify="space-between">  
                              <v-row justify="end" class="mr-1">
                                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>                            
                              </v-row>                                         
                            </v-col>                                          
                        </v-row>
                        <v-row class="pt-0" align="center" justify="space-between" >                        
                          <v-col md="2" class="pt-0">
                            <v-text-field
                              v-model="modelSearch.P_DI_NO"
                              :label="$t('di_no')"                   
                              clearable
                              dense
                              hide-details
                            />
                          </v-col>  
                          <v-col md="2"  class="pt-0">
                              <date-picker
                                        :inputValue="modelSearch.P_DI_DATE_FR"
                                        :label="$t('di_date_from')"
                                        @returnValue="modelSearch.P_DI_DATE_FR = $event"
                                        :isClearable="true"
                                        :defaultType="''"
                                        placeholder=" "
                              ></date-picker>                                                           
                          </v-col>
                          <v-col md="2"  class="pt-0">
                            <date-picker
                                        :inputValue="modelSearch.P_DI_DATE_TO"
                                        :label="$t('di_date_to')"
                                        @returnValue="modelSearch.P_DI_DATE_TO = $event"
                                        :isClearable="true"
                                        :defaultType="''"
                                        placeholder=" "
                              ></date-picker>                                                       
                          </v-col>                                                                     
                         
                          <v-col md="2" class="pt-0">
                              <v-text-field
                                v-model="modelSearch.P_DO_NO"
                                :label="$t('do_no')"                                             
                                clearable
                                dense
                                hide-details
                              />
                            </v-col>  
                            <v-col md="2"  class="pt-0">
                              <date-picker
                                      :inputValue="modelSearch.P_DO_DATE_FR"
                                      :label="$t('do_date_from')"
                                      @returnValue="modelSearch.P_DO_DATE_FR = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                              ></date-picker>                                                    
                            </v-col>
                            <v-col md="2"  class="pt-0">
                              <date-picker
                                      :inputValue="modelSearch.P_DO_DATE_TO"
                                      :label="$t('do_date_to')"
                                      @returnValue="modelSearch.P_DO_DATE_TO = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                              ></date-picker>                                                        
                            </v-col>                                             
                        </v-row> 
                     
                        <v-row align="center" justify="space-between" >  
                             <v-col md="3" class="pt-0">
                              <v-text-field
                                v-model="modelSearch.P_CONSIGNOR"
                                :label="$t('consignor')"                   
                                clearable
                                dense
                                hide-details
                              />
                            </v-col>  
                           
                           <v-col md="1" class="pt-0">
                            <v-select                
                              :label="$t('storage_type')"
                              v-model="modelSearch.P_STORAGE_TYPE"                   
                              item-value="CODE"
                              item-text="NAME"
                              :items="dataList.lstStorageStatus01"               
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
                                v-model="modelSearch.P_LOCATION"
                                :label="$t('location')"                   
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
                            <v-col md="2" class="pt-0">
                              <v-text-field
                                v-model="modelSearch.P_PALLET_NO"
                                :label="$t('pallet_no')"                   
                                clearable
                                dense
                                hide-details
                              />
                            </v-col>                                              
                        </v-row>                                    
                      </v-card>
                    
                    </v-col>
                  </v-row>              
                  <v-row align="center" justify="space-between"  no-gutters>                   
                          <v-col cols="12" class="py-0 px-0">
                            <DataGirdView
                              column-resizing-mode="widget"
                              ref="grdDetail01"                   
                              sel_procedure="CW_SEL_CS40040_POP02_1_NOCACHE"
                              upd_procedure=""
                              @setDataSource="onAfterLoad"
                              @cellDblClick="onRowDblClickGrd1"
                              select_mode="MultipleHideBox"
                              :auto_load="false"
                              :max_height="limitHeight * 0.3"
                            
                              :filter_paras="[
                                    this.modelSearch.P_TCO_COMPANY_PK,
                                    this.modelSearch.P_TCO_BUSPLACE_PK,
                                    this.modelSearch.P_DI_NO,
                                    this.modelSearch.P_DI_DATE_FR,
                                    this.modelSearch.P_DI_DATE_TO,                                    
                                    this.modelSearch.P_DO_NO,
                                    this.modelSearch.P_DO_DATE_FR,
                                    this.modelSearch.P_DO_DATE_TO,
                                    this.modelSearch.P_CONSIGNOR,
                                    this.modelSearch.P_STORAGE_TYPE,                                    
                                    this.modelSearch.P_ITEM_SEARCH,
                                    this.modelSearch.P_LOCATION,
                                    this.modelSearch.P_LOT_NO,
                                    this.modelSearch.P_PALLET_NO
                                ]"                   
                              :update_paras="[ 
                                'PK'                       
                                ]"
                            :header="[  
                               {  dataField: 'SLIP_STATUS',  caption: $t('slip_status') , allowEditing: false,  visible: false }, 
                                {  dataField: 'DI_NO',  caption: $t('di_no') , allowEditing: false }, 
                                {  dataField: 'DI_DATE',  caption: $t('di_date') , allowEditing: false,  dataType: 'date'},
                                {  dataField: 'STORAGE_TYPE',  caption: $t('storage_type') , allowEditing: false,  visible: false},
                                {  dataField: 'DO_NO',  caption: $t('do_no') , allowEditing: false },                                
                                {  dataField: 'PARTNER_ID',  caption: $t('partner_id') , allowEditing: false,  visible: false},
                                {  dataField: 'PARTNER_NAME',  caption: $t('partner_name') , allowEditing: false},
                              
                                {  dataField: 'ITEM_CODE',  caption: $t('item_code') , allowEditing: false, visible: true },
                                {  dataField: 'ITEM_NAME',  caption: $t('item_name') , allowEditing: false, visible: true },
                                {  dataField: 'UOM',  caption: $t('unit') , allowEditing: false },
                                {  dataField: 'LOCATION_ID',  caption: $t('location') , allowEditing: false},
                                {  dataField: 'PALLET_NO',  caption: $t('pallet_no') , allowEditing: false},                                
                                {  dataField: 'WEIGHT_UNIT',  caption: $t('w_count') , allowEditing:false, formatFloat: this.cwCommonParam.CW_F_NUM1},
                                {  dataField: 'QTY',  caption: $t('p_count') , allowEditing:false, formatFloat: this.cwCommonParam.CW_F_NUM2},
                                {  dataField: 'TOTAL_WEIGHT',  caption: $t('qty') , allowEditing:false, formatFloat: this.cwCommonParam.CW_F_NUM3},
                                {  dataField: 'P_SIZE',           caption: this.$t('size'),        allowEditing: false },                                              
                                {  dataField: 'LOT_NO',           caption: this.$t('serial_no_lot_no'), allowEditing: false },      
                                {  dataField: 'EXPIRE_DATE',      caption: this.$t('expire_date'), allowEditing: false,     dataType:'date' },                                          
                                {  dataField: 'MANU_DATE',        caption: this.$t('manu_date'), allowEditing: false,     dataType:'date' },                                   
                                {  dataField: 'PK',  caption: $t('pk') , allowEditing:false ,visible:false }                                                                      
                            ]"                        
                            />
                          </v-col>                           
                  </v-row>  
                  <v-row class="pt-2"  align="center" justify="space-between" >                                                                   
                       
                        <v-col md="12" class="pt-0" align="right" justify="space-between">  
                                <v-row justify="end" class="mr-1">                                         
                                      <BaseButton icon_type="add_new" :btn_text="$t('add_data')" :disabled="isProcessing"  @onclick="onClickButton('btnAddData')"/>                                                                                                                                            
                                      <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"  @onclick="onClickButton('btnDelete')"/> 
                                      <BaseButton icon_type="approve" :btn_text="$t('get_data')" :disabled="isProcessing"  @onclick="onClickButton('btnGetData')"/>                                                                          
                                </v-row>                                                                                                        
                        </v-col>                                                                                        
                      </v-row>        
                  <v-row align="center" justify="space-between"  no-gutters>                   
                          <v-col cols="12" class="pt-0">
                            <DataGirdView
                              column-resizing-mode="widget"
                              ref="grdDetail02"                   
                              sel_procedure=""
                              upd_procedure=""
                              @setDataSource="onAfterLoad"                            
                              select_mode="MultipleHideBox"
                              :auto_load="false"
                              :max_height="limitHeight * 0.3"
                            
                              :filter_paras="[]"                   
                              :update_paras="[]"
                            :header="[  
                               {  dataField: 'SLIP_STATUS',  caption: $t('slip_status') , allowEditing: false,  visible: false }, 
                                {  dataField: 'DI_NO',  caption: $t('di_no') , allowEditing: false }, 
                                {  dataField: 'DI_DATE',  caption: $t('di_date') , allowEditing: false,  dataType: 'date'},
                                {  dataField: 'STORAGE_TYPE',  caption: $t('storage_type') , allowEditing: false,  visible: false},
                                {  dataField: 'DO_NO',  caption: $t('do_no') , allowEditing: false },                                
                                {  dataField: 'PARTNER_ID',  caption: $t('partner_id') , allowEditing: false,  visible: false},
                                {  dataField: 'PARTNER_NAME',  caption: $t('partner_name') , allowEditing: false},
                              
                                {  dataField: 'ITEM_CODE',  caption: $t('item_code') , allowEditing: false, visible: true },
                                {  dataField: 'ITEM_NAME',  caption: $t('item_name') , allowEditing: false, visible: true },
                                {  dataField: 'UOM',  caption: $t('unit') , allowEditing: false },
                                {  dataField: 'LOCATION_ID',  caption: $t('location') , allowEditing: false},
                                {  dataField: 'PALLET_NO',  caption: $t('pallet_no') , allowEditing: false},                                
                                {  dataField: 'WEIGHT_UNIT',  caption: $t('w_count') , allowEditing:false, formatFloat: this.cwCommonParam.CW_F_NUM1},
                                {  dataField: 'QTY',  caption: $t('p_count') , allowEditing:false, formatFloat: this.cwCommonParam.CW_F_NUM2},
                                {  dataField: 'TOTAL_WEIGHT',  caption: $t('qty') , allowEditing:false, formatFloat: this.cwCommonParam.CW_F_NUM3},
                                {  dataField: 'P_SIZE',           caption: this.$t('size'),        allowEditing: false },                                              
                                {  dataField: 'LOT_NO',           caption: this.$t('serial_no_lot_no'), allowEditing: false },      
                                {  dataField: 'EXPIRE_DATE',      caption: this.$t('expire_date'), allowEditing: false,     dataType:'date' },                                          
                                {  dataField: 'MANU_DATE',        caption: this.$t('manu_date'), allowEditing: false,     dataType:'date' },                                   
                                {  dataField: 'PK',  caption: $t('pk') , allowEditing:false ,visible:false }                                                                      
                            ]"                        
                            />
                          </v-col>                           
                  </v-row>        
                </v-card>
              </v-col>                       
            </v-row>    
          </v-container>
       </v-card-text>
      </v-card>  
    </v-dialog>
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    
  </v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DatePicker from "@/components/control/DatePicker";
import DataGirdView from "@/components/control/DataGridView";

export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    DataGirdView,
    ConfirmDialog,
    AlertDialog
  },
  data: () => ({
    dialogIsShow: false,
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstPartnerType01: [],
      lstOrigin01: [],
      lstIncomeStatus01: [],
      lstIncomeType01: [],
      lstStorageStatus01: [],       
      lstSlipStatus01: [],
      selectList:[],
      selectedDatas:[]
    },
    CustomerType: "",
    chkCheckAll1: false,
    returnRows: 0,   
    modelSearch:{
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_DI_NO: "",
      P_DI_DATE_FR: null,
      P_DI_DATE_TO: "",     
      P_DO_NO: null,      
      P_DO_DATE_FR: null,
      P_DO_DATE_TO: null,
      P_CONSIGNOR: "",
      P_STORAGE_TYPE: "",
      P_ITEM_SEARCH: null,
      P_LOCATION: null,
      P_LOT_NO: "",
      P_PALLET_NO: ""
    },
    objClick: "",
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    //this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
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
      return this.windowHeight;
    },
    cwCommonParam() {
        return {...this.$store.getters["auth/cwCommonParam"]}
      }
  },
  methods: {

    callBackData(datas) {
      this.$emit("callBackData", datas);
      this.$refs.grdDetail01.Clear();
      this.$refs.grdDetail02.Clear();
      this.dialogIsShow = false;
    },
   
    onAfterLoad()
    {
      this.returnRows = this.$refs.grdDetail01.getDataSource().length;
    },

     onRowDblClickGrd1(_even){
      // if(!this.isExists(_event.data)){
      //   this.dataGrid2.unshift(this.objRowSelected(_event.data));
      //   this.setColorRow(true, _event.dataIndex);
      // }
      let entry = _even.data;
      let idx = this.$refs.grdDetail02.getDataSource().findIndex((d) => d["PK"] == entry.PK);
      if (idx >= 0) {
         this.$refs.alertDialog.showAlert( "warning","warning",this.$t("duplicate_data") );
      } 
      else 
      {
        var arrRowSelected =  this.$refs.grdDetail01.getSelectRowsData();
          this.$refs.grdDetail02.addRowStruct(arrRowSelected[0]);
      }          
    },
   
    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdDetail01.loadData();        
          break;       
        case "btnAddData": 
            let idx = 0;
            var arrRowSelected =  this.$refs.grdDetail01.getSelectRowsData();
            for(var i = 0; i < arrRowSelected.length; i++){
              idx = this.$refs.grdDetail02.getDataSource().findIndex((d) => d["PK"] == arrRowSelected[i].PK);
              if (idx >= 0) {
                this.$refs.alertDialog.showAlert( "warning","warning",this.$t("duplicate_data") );
                break;
              } 
              else 
              {               
                  this.$refs.grdDetail02.addRowStruct(arrRowSelected[i]);
              }   
            }        
          break;
        case "btnDelete":  
            this.$refs.grdDetail02.deleteRows();                 
          break;       
        case "btnGetData":  
            let rtn_data = this.$refs.grdDetail02.getDataSource();
            this.callBackData(rtn_data);               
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
      //this.$refs.grdDetail01.reRender(); 
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['CODC0010','LGCM0210','CS0002','CS0001','CS0004','CS0005' ],  this.user.TCO_COMPANY_PK  );
      this.dataList.lstPartnerType01 = lstCommoncode[0];
      this.dataList.lstOrigin01 = lstCommoncode[1];
      this.dataList.lstStorageStatus01 = lstCommoncode[2];
      this.dataList.lstIncomeStatus01 = lstCommoncode[3]; 
      this.dataList.lstSlipStatus01  = lstCommoncode[4]; 

      this.dataList.lstPartnerType01.unshift({ CODE: "", NAME: "All" }); 
      this.dataList.lstOrigin01.unshift({ CODE: "", NAME: "All" });      
      this.dataList.lstStorageStatus01.unshift({ CODE: "", NAME: "All" });
      this.dataList.lstIncomeStatus01.unshift({ CODE: "", NAME: "All" });
      this.dataList.lstSlipStatus01.unshift({ CODE: "", NAME: "All" });      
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
