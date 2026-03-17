<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-dialog id="view_slip" max-width="1300" v-model="dialogIsShow"> 
        <v-card> 
          <v-card-title class="headline primary-gradient white--text py-2">{{ $t('view_slip') }}
            <v-spacer></v-spacer>
            <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
          </v-card-title>
          <v-card-text class="pa-0">
            <v-container>  
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                     <v-row align="center" justify="space-between" > 
                       <v-col md="2"  class="pt-3">
                          <BaseDatePicker :label="$t('order_date_from')" v-model="modelSearch.P_FROM_DT" default />                                                                     
                        </v-col>
                        <v-col md="2"  class="pt-3">
                          <BaseDatePicker :label="$t('order_date_to')" v-model="modelSearch.P_TO_DT" default />                                                           
                        </v-col>                                                            
                        <v-col md="2" class="pt-3">
                          <v-text-field
                            v-model="modelSearch.P_SLIP_NO"
                            :label="$t('deli_no_so_no')"                   
                            clearable
                            dense
                            hide-details
                          />
                        </v-col>
                        <v-col md="2" class="pt-3">
                          <v-text-field
                            v-model="modelSearch.P_VEHICLE"
                            :label="$t('vehicle_no')"                   
                            clearable
                            dense
                            hide-details
                          />
                        </v-col>
                        <v-col md="1" class="pt-3">
                          <v-select
                              v-model="modelSearch.P_STATUS"
                              :label="$t('status')"
                              :items="dataList.lstStatus"
                              item-value="PK"
                              item-text="TEXT"
                              dense
                              cache-items
                              hide-details
                          />
                        </v-col> 
                        <v-col md="2" class="pt-3"  align="center">
                          <i style="color:red; ">{{$t('rows')}} : {{this.returnRows}}  </i>    
                        </v-col>   
                         <v-col md="1" class="pt-3">  
                              <v-row justify="end" class="mr-1"> 
                                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>                                                                     
                              </v-row>                                                                                                  
                          </v-col>                 
                     </v-row>
                    <v-row align="center" justify="space-between" > 
                                           
                      <v-col md="12" class="pt-0">
                        <v-row justify="center" class="mr-1"> 
                              <BaseButton icon_type="approve" :btn_text="$t('approve_delivery')" :disabled="modelSearch.P_STATUS=='3'" @onclick="onClickButton('btnApprove')"/>
                              <BaseButton icon_type="cancel" :btn_text="$t('cancel_delivery')" :disabled="modelSearch.P_STATUS!='3'" @onclick="onClickButton('btnCancel')"/>
                              <BaseButton icon_type="save" :btn_text="$t('update_delivery')" :disabled="modelSearch.P_STATUS=='3'" @onclick="onClickButton('btnSave')"/>
                              <BaseButton icon_type="delete" :btn_text="$t('delete_delivery')" :disabled="modelSearch.P_STATUS=='3'" @onclick="onClickButton('btnDelete')"/>                                                                                              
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
                    sel_procedure="LG_SEL_5010091_POP01_1"
                    upd_procedure="LG_UPD_5010091_POP01_1"
                    select_mode="Multiple"
                    :auto_load="false"
                    :max_height="limitHeight"
        		        @setDataSource="setDataSourced"

                    :filter_paras="[
                          this.modelSearch.P_FROM_DT,
                          this.modelSearch.P_TO_DT,
                          this.modelSearch.P_SLIP_NO,                         
                          this.modelSearch.P_VEHICLE,
                          this.modelSearch.P_STATUS                        
                      ]"                   
                    :update_paras="[
                        'SLIP_NO','OUT_DATE','CHK','OUT_QTY','ITEM_CODE','ITEM_NAME','PARTNER_NAME','UNIT_PRICE','TOTAL_AMOUNT','VEHICLE_NO','DELI_ADDR','TLG_GD_OUTGO_M_PK','ITEM_PK','TLG_GD_OUTGO_D_PK'
                      ]"
                  :header="[                                                          
                    {dataField: 'SLIP_NO',caption: this.$t('delivery_dlip_no'), allowEditing: false, fixed: true, allowMerge: true},  
                    {dataField: 'OUT_DATE',caption: this.$t('delivery_date'), allowEditing: false, dataType: 'date', fixed: true, allowMerge: true },                    
                    {dataField: 'OUT_QTY',caption: this.$t('deli_qty'), allowEditing: false, formatFloat:'0' },                     
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false }, 
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },       
                    {dataField: 'PARTNER_NAME',caption: this.$t('customer'), allowEditing: false },                                       
                    {dataField: 'UNIT_PRICE',caption: this.$t('unit_price'), allowEditing: false, formatFloat:'2' },                      
                    {dataField: 'TOTAL_AMOUNT',caption: this.$t('total_amount'), allowEditing: false, formatFloat:'0' }, 
                    {dataField: 'VEHICLE_NO',caption: this.$t('vehicle_no'), allowEditing: true, bgColor: '#FFFF00' },                                                                                
                    {dataField: 'DELI_ADDR',caption: this.$t('deli_loc'), allowEditing: true , bgColor: '#FFFF00'}                                      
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
    
  </v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DatePicker from "@/components/control/DatePicker";


export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    ConfirmDialog,
    AlertDialog
  },
  data: () => ({
    isRefresh: 0,
    dialogIsShow: false,
    dataList: {
      lstStatus: []
    },
    flag_make_cancel: 0,
    returnRows : 0,
    txtOutGoPK: "",
       
    modelSet: {  
      deli_date: "",
      vehicle:"",
      deli_loc: ""     
    },
    modelSearch:{
      P_VEHICLE:"",
      P_STATUS: "",
      P_FROM_DT: "",
      P_TO_DT: "",
      P_SLIP_NO: ""
    },

    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.dataList.lstStatus = [{PK:"2", TEXT: "Save"},{PK:"3", TEXT: "Approve"},{PK:"4", TEXT: "Cancel"}];
    this.modelSearch.P_STATUS = "2";
  },


  watch: {
  dialogIsShow(val)
   {
     if (val)
     {       
       this.isRefresh = 0;
       this.modelSearch.P_STATUS = "2";
     }
     else
     {                  
       this.$refs.grdDetail01.Clear();
       this.$emit("callBackData", this.isRefresh);
     }
   },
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


    setDataSourced() {
      this.returnRows = this.$refs.grdDetail01.getDataSource().length;     
    },


    //-------------------------------------------------------
    onValidate_Cancel()
    {
        if (this.$refs.grdDetail01.getSelectRowsData().length > 0) 
        {
           return 0; 
        }
        else
        {
            //alert("There is no select data to make delivery");
            this.showNotification("danger", this.$t("there_is_no_select_data_rows"), "");
            return 1; 
        }
        return 0;
    },

    onProcess(obj)
    {
            let OUTGO_PK = "";
            let t_link = "";
            
            for( let i=0; i<this.$refs.grdDetail01.getSelectRowsData().length; i++)
            {                                     
                OUTGO_PK = OUTGO_PK + t_link + this.$refs.grdDetail01.getSelectRowsData()[i].TLG_GD_OUTGO_M_PK ;
                t_link = ",";
            }
            
            this.txtOutGoPK = OUTGO_PK;
            this.onApproveCancel(obj)
               
    },

    //-------------------------------------------------------
    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdDetail01.loadData();        
          break;              
        case "btnSave":
          this.objClick = "btnSave";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          break;
        case "btnDelete":
          this.objClick = "btnDelete";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
          break;    
        case "btnCancel":
          this.objClick = "btnCancel";
          if (this.onValidate_Cancel() === 0)
          {
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_cancel"),"warning");
          }          
          break; 
        case "btnApprove":
          this.objClick = "btnApprove";
          if (this.onValidate_Cancel() === 0)
          {
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_approve"));
          }          
          break;    
                
        case "btnAgreeCF":    
          if (this.objClick == "btnSave") {
            this.isRefresh = 1;
            this.$refs.grdDetail01.saveData(); 
          } else if (this.objClick == "btnDelete") {
            this.isRefresh = 1;
            this.$refs.grdDetail01.deleteRows2();       
          } else if (this.objClick == "btnCancel") {
            this.onProcess('CANCEL');
          } else if (this.objClick == "btnApprove") {
            this.onProcess('APPROVE');         
          } 
          
          break;        
      }
    },

   
    /*NOTE: */
    
  async onApproveCancel(obj) {
      const dso = {
        type: "process",
        updpro: "LG_PRO_5010091_POP01_1",
        para: [obj,this.txtOutGoPK,this.user.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.isRefresh = 1;
        let mess = (obj == "CANCEL") ? this.$t("delivery_cancel_finish") : this.$t("delivery_approve_finish");
        this.showNotification("success","Information",mess);   
        this.$refs.grdDetail01.loadData();       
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
