<!--
vng-201: PQH 
2020-07-06: Dialog for get data current stock
-->
<template>
<div>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-dialog id="view-rr-dialog" max-width="1200" v-model="dialogIsShow">
      <v-card>
        <v-card-title class="headline primary-gradient white--text py-2">
          <span>{{ $t("view_rr") }}</span>
          <v-spacer></v-spacer>
          <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
        </v-card-title>
        <v-card-text class="pa-0">
          <v-container>
            <v-row class="pt-2" align="center" justify="space-between" >
                 <v-col md="6" class="pt-0">      
                    <BaseInput v-model="RI_NO" :label="$t('ri_no')" readonly @keyPressEnter="onSearch" />            
                  </v-col>
                  <v-col md="6" class="pt-0">
                    <v-row class="mr-1">
                      <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch" />
                      <BaseButton
                        icon_type="confirm"
                        :btn_text="$t('confirm')"
                        :disabled="STATUS=='3' || !_hasValue(P_TLG_RO_RESULT_M_PK)"
                        @onclick="onClickButton('btnSubmit')"
                      />
                      <BaseButton
                         icon_type="cancel"
                        :btn_text="$t('cancel')"
                        :disabled="STATUS!='3'"
                        @onclick="onClickButton('btnCancel')"
                      />
                      <BaseButton
                        icon_type="update"
                        :btn_text="$t('update')"
                        :disabled="!_hasValue(P_TLG_RO_RESULT_M_PK)"
                        @onclick="updateRI"
                      />
                      <BaseButton
                        icon_type="delete"
                        :btn_text="$t('delete')"
                        :disabled="STATUS=='3' || !_hasValue(P_TLG_RO_RESULT_M_PK)"
                        @onclick="onClickButton('btnDelete')"
                      />
                    </v-row>
                  </v-col>
                
            </v-row>
         
            <v-row class="pt-2" align="center" justify="space-between" >
              <v-col cols="12"  class="pt-0">
                <DataGridView
                  ref="grdMaster"
                  sel_procedure="CW_SEL_CS30031_POP02_01_NOCACHE"
                  :filter_paras="[this.P_MASTER_PK]"
                  :max_height="limitHeightGrd1" 
                  @cellDblClickData="masterCellDblClickData"
                  @cellClickData="masterCellClickData"     
                   @setDataSource="onAfterLoadGrid(1)"  
                   :header="[  
                    {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:'0' }, 
                    { dataField: 'RO_AUTO_YN', caption: $t('maked_auto'), allowEditing: false },
                    {dataField: 'SLIP_STATUS',caption: this.$t('slip_status'), allowEditing: false }, 
                    {dataField: 'RR_NO',caption: this.$t('rr_no'), allowEditing: false },    
                    {dataField: 'RR_DATE',caption: this.$t('rr_date'), allowEditing: false, dataType:'date' },      
                    {dataField: 'RI_NO',caption: this.$t('ri_no'), allowEditing: false },   
                    {dataField: 'RI_DATE',caption: this.$t('ri_date'), allowEditing: false, dataType:'date' }, 
                    {dataField: 'STORAGE_TYPE',caption: this.$t('storage_type'), allowEditing: false},                                    
                    {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false },   
                    {dataField: 'RO_DATE',caption: this.$t('ro_date'), allowEditing: false, dataType:'date' },                      
                    {dataField: 'INCOME_PLAN_DATE',caption: this.$t('incoming_plan_date'), allowEditing: false, dataType:'date' }, 
                    {dataField: 'PARTNER_ID',caption: this.$t('consignor_code'), allowEditing: false }, 
                    {dataField: 'PARTNER_NAME',caption: this.$t('consignor_name'), allowEditing: false },                     
                    {dataField: 'INCOME_STATUS',caption: this.$t('incoming_status'), allowEditing: false },
                    {dataField: 'BL_NO',caption: this.$t('bl_no'), allowEditing: false }, 
                    {dataField: 'CARTON_QTY',caption: this.$t('carton_qty'), allowEditing: false, formatFloat:'0' },     
                    {dataField: 'ORIGIN',caption: this.$t('origin'), allowEditing: false },
                    {dataField: 'ITEM_COUNT',caption: this.$t('item_count'), allowEditing: false, formatFloat:'0' },
                    {dataField: 'RI_P_COUNT',caption: this.$t('ri_p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                    {dataField: 'RI_QTY',caption: this.$t('ri_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                    {dataField: 'REQ_P_COUNT',caption: this.$t('req_p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },                                                               
                    {dataField: 'REQ_QTY',caption: this.$t('req_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 } , 
                    {dataField: 'RR_P_COUNT',caption: this.$t('rr_p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 } , 
                    {dataField: 'RR_QTY',caption: this.$t('rr_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 }  
                  ]"
                />
              </v-col>
            </v-row>

            <v-row class="pt-2" align="center" justify="space-between" >
              <v-col cols="12"  class="pt-0">
                <DataGridView
                  ref="grdDetail1"
                  :filter_paras="[this.P_TLG_RO_RESULT_M_PK]"
                  sel_procedure="CW_SEL_CS30031_POP02_02_NOCACHE"
                  upd_procedure=""
                  :update_paras="[                   
                  ]"
                  :max_height="limitHeightGrd2"
                 
                  @cellDblClickData="detailrCellDblClickData"
                  @cellClickData="detailrCellClickData"                 
                  :header="[  
                            {  dataField: 'SEQ',  caption: $t('seq') , allowEditing: false },
                            {  dataField: 'CATEROGY',  caption: $t('category') , allowEditing: false }, 
                            {  dataField: 'ITEM_CODE',  caption: $t('item_code') , allowEditing: false }, 
                            {  dataField: 'ITEM_NAME',  caption: $t('item_name') , allowEditing: false},
                            {  dataField: 'UOM',  caption: $t('uom') , allowEditing: false },
                            {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                            {dataField: 'RI_P_COUNT',caption: this.$t('ri_p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                            {dataField: 'RI_QTY',caption: this.$t('ri_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                            {dataField: 'REQ_P_COUNT',caption: this.$t('req_p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },                                                               
                            {dataField: 'REQ_QTY',caption: this.$t('req_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 } , 
                            {dataField: 'RR_P_COUNT',caption: this.$t('result_p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 } , 
                            {dataField: 'RR_QTY',caption: this.$t('result_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 } ,
                         
                            {  dataField: 'LOT_NO',  caption: $t('lot_no') , allowEditing: false},
                            {  dataField: 'EXPIRE_DATE',  caption:$t('expire_date') , allowEditing: false, dataType: 'date'},
                            {  dataField: 'MANUFACT_DATE',  caption: $t('manufact_date') , allowEditing: false, dataType: 'date'},
                            {  dataField: 'P_SIZE',  caption: $t('size') , allowEditing: false },
                            {  dataField: 'DESCRIPTION',  caption: $t('description') , allowEditing: true }                                                                                                                              
                          ]"      
                   
                />
              </v-col>
            </v-row>   

            <v-row class="pt-2" align="center" justify="space-between" >
              <v-col cols="12"  class="pt-0">
                <DataGridView
                  ref="grdDetail2"
                  :filter_paras="[this.P_TLG_RO_RESULT_M_PK, this.P_TLG_RO_RESULT_D_PK]"
                  sel_procedure="CW_SEL_CS30031_POP02_03_NOCACHE"
                  upd_procedure=""
                  :update_paras="[                   
                  ]"
                  :max_height="limitHeightGrd3"                  
                  select_mode="MultipleHideBox"                
                  :header="[ 
                            {  dataField: 'SEQ',  caption: $t('seq') , allowEditing: false }, 
                            {  dataField: 'STORAGE_TYPE',  caption: $t('storage_type_nm') }, 
                            {  dataField: 'STRG_NAME',  caption: $t('strg_name') , allowEditing: false},
                            {  dataField: 'LOCATION_ID',  caption: $t('location_id') , allowEditing: false }, 
                            {  dataField: 'PALLET_NO',  caption: $t('pallet_no') , allowEditing: false},
                            {  dataField: 'CATEROGY',  caption: $t('category') , allowEditing: false},
                            {  dataField: 'ITEM_CODE',  caption: $t('item_code') , allowEditing: false},
                            {  dataField: 'ITEM_NAME',  caption: $t('item_name') , allowEditing: false},
                            {  dataField: 'UOM',  caption: $t('uom') , allowEditing: false},
                            {  dataField: 'CONFIRM_YN',  caption: $t('confirm_yn') , allowEditing: true,allowEditing: true, dataType:'checkbox' },
                            {  dataField: 'W_COUNT',  caption: $t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1},
                            {  dataField: 'P_COUNT',  caption: $t('p_count') , allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2},
                            {  dataField: 'QTY',  caption: $t('qty') , allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3},
                          
                            {  dataField: 'LOT_NO',  caption: $t('lot_no') , allowEditing: false},
                            {  dataField: 'EXPIRE_DATE',  caption: $t('expire_date') , allowEditing: false, dataType: 'date'},
                            {  dataField: 'MANUFACT_DATE',  caption: $t('manufact_date') , allowEditing: false, dataType: 'date'},
                            {  dataField: 'P_SIZE',  caption: $t('p_size') , allowEditing: false },
                            {  dataField: 'DESCRIPTION',  caption: $t('description') , allowEditing: true },                                                     
                          ]"   
                />
              </v-col>
            </v-row>                 
          </v-container>
        </v-card-text>
      </v-card>
    </v-dialog>
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <c-s30111 ref="refRREntry" @callBackData="callBackData"/>
  </v-container>    
</div>

</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import CS30111 from "@/pages/CS/30/CS30111_POP01";
export default {
  name: 'free-item-dialog',
  components: {ConfirmDialog,CS30111 },
  data: () => ({
    dialogIsShow: false,    
    P_MASTER_PK: "",
    fileSave: null,
    txtFile: [],
    isApprove: false,
    lstStorageType:[],
    lstOrigin: [],
    P_TLG_RO_RESULT_M_PK: "",
    P_TLG_RO_RESULT_D_PK: "" ,
    STATUS: "",
    RI_NO: "",
    objClick: "",
    isRefresh: 0,
  }),
  watch: {
    dialogIsShow(val) {
      if(val === false) {
        this.$refs.grdMaster.Clear();
        this.$refs.grdDetail1.Clear();
        this.$refs.grdDetail2.Clear();
        this.P_TLG_RO_RESULT_M_PK = "";
        this.P_TLG_RO_RESULT_D_PK = "";
        this.STATUS = "";
        this.$emit("callBackData", this.isRefresh);
      }else{                
        try
        {
          this.isRefresh = 0;
          this.onSearch();
        }
        catch(e)
        {
           this.$nextTick(() => {
            this.onSearch();
          });   
        }
      }
    },
  },
  mounted(){
    
  },
  computed: {    
    limitHeightGrd1() {return this.windowHeight * 0.15 },
    limitHeightGrd2() {return this.windowHeight * 0.15 },
    limitHeightGrd3() {return this.windowHeight * 0.30 },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  created() {
    console.log('created - paras Item Info Create 11')  
  },
  methods: {

    callBackData(obj) {        
        if (obj == 1)
        {
          this.isRefresh = 1;
          this.onSearch();       
        }       
    },

    onClickButton(obj) {
      switch (obj) {              
        case "btnSubmit":
          this.objClick = "btnSubmit";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_confirm"));
          break; 
        case "btnCancel":
          this.objClick = "btnCancel";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_cancel"),"warning");
          break; 
        case "btnDelete":
          this.objClick = "btnDelete";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
          break; 
        
        case "btnAgreeCF":    
          switch (this.objClick){           
            case "btnDelete":
              this.isRefresh = 1;
              this.onProcess("DELETE");
            break;             
            case "btnSubmit":
              this.isRefresh = 1;
              this.onProcess("CONFIRM");
            break; 
            case "btnCancel":
              this.isRefresh = 1;
              this.onProcess("CANCEL");
            break; 
           
          } 
          
          break;        
      }
   },

   async onProcess(action) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS30031_POP02_01",
        para: [action,this.P_TLG_RO_RESULT_M_PK],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.isRefresh = 1;
        this.showNotification("success","Information",this.$t("success"));
        this.onSearch();
      }
    },

     onAfterLoadGrid(id)
    {    
      let itemsCount = this.$refs.grdMaster.getDataSource().length ;
      if (itemsCount > 0)
      {
        this.P_TLG_RO_RESULT_M_PK = this.$refs.grdMaster.getDataSource()[0].PK ;
        this.P_TLG_RO_RESULT_D_PK = "";
        this.RI_NO = this.$refs.grdMaster.getDataSource()[0].RI_NO;
        this.STATUS = this.$refs.grdMaster.getDataSource()[0].STATUS;
        this.$refs.grdDetail1.loadData();
        this.$refs.grdDetail2.loadData();
      }  
      else
      {
        this.P_TLG_RO_RESULT_M_PK = "";
        this.P_TLG_RO_RESULT_D_PK = "";
        this.RI_NO = "";
        this.$refs.grdDetail1.Clear();
        this.$refs.grdDetail2.Clear();
      }      
    },
    
    masterCellDblClickData(data) {
      this.updateRI(data.PK);
    },
    updateRI(PK)
    {
      this.$refs.refRREntry.modelMaster.PK = this._hasValue(PK) ? PK : this.P_TLG_RO_RESULT_M_PK;
      this.$refs.refRREntry.dialogIsShow = true;
    },
    masterCellClickData(data) {
     this.onSelectMaster(data);
    },
    onSelectMaster(data) {
      if (this._hasValue(data.PK)) {        
        this.P_TLG_RO_RESULT_M_PK = data.PK;
        this.P_TLG_RO_RESULT_D_PK = "";  
        this.RI_NO  = data.RI_NO;
        this.STATUS = data.STATUS;
        this.$refs.grdDetail1.loadData();
        this.$refs.grdDetail2.loadData();
      }
    },

    detailrCellDblClickData(data) {
      if (this._hasValue(data.PK)) {        
        this.P_TLG_RO_RESULT_D_PK = data.PK;
        this.$refs.grdDetail2.loadData();
      }
    },
    detailrCellClickData(data) {
      if (this._hasValue(data.PK)) {        
        this.P_TLG_RO_RESULT_D_PK = data.PK;
        this.$refs.grdDetail2.loadData();
      }
    },

    onSearch()
    {
      this.$refs.grdMaster.loadData();
    },
   
  }
}
</script>
