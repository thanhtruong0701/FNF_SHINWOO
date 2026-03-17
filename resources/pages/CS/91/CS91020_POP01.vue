<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-dialog id="truck_in_out" max-width="1500" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('truck_in_out') }}
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-card-text class="pa-0">
        <v-container>
          <v-card class="pa-2 pt-0" v-show="true">
            <v-row class="pt-0" align="center" justify="space-between">
              <v-col md="4" class="pt-3">
                <BaseSelect :label="$t('company')" v-model="modelMaster01.TCO_COMPANY_PK" :lstData="lstCompany" item-text="TEXT" item-value="PK" />
              </v-col>
              <v-col md="2" class="pt-3">
                <BaseSelect :label="$t('biz_center')" v-model="modelMaster01.TCO_BUSPLACE_PK" :lstData="lstBiz2" item-text="TEXT" item-value="PK" />
              </v-col>
              <v-col md="1" class="pt-3" align="center">
              </v-col>
              <v-col md="5" class="pt-3" align="right" justify="space-between">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="add_new" :btn_text="$t('new')" @onclick="onClickButton('masterAddNew')" :disabled="!(P_TRUCK_GROUP == 'BV')" />
                  <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('masterSave01')" :disabled="!(P_TRUCK_GROUP == 'BV')" />
                  <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButton('masterDelete01')" :disabled="!(modelMaster01.SLIP_STATUS == '0'  && P_TRUCK_GROUP == 'BV')" />
                  <BaseButton icon_type="confirm" :btn_text="$t('confirm')" @onclick="onClickButton('masterComfirm01')" :disabled="!(modelMaster01.SLIP_STATUS == '0' && P_TRUCK_GROUP == 'BV')" />
                  <BaseButton icon_type="cancel" :btn_text="$t('cancel')" @onclick="onClickButton('masterCancel01')" :disabled="!(modelMaster01.SLIP_STATUS == '1'  && P_TRUCK_GROUP == 'BV')" />
                  <BaseButton icon_type="process" :btn_text="$t('out_go')" @onclick="onClickButton('masterOutGo01')" :disabled="!(modelMaster01.SLIP_STATUS == '2'  && P_TRUCK_GROUP == 'BV')" />
                </v-row>
              </v-col>
            </v-row>
            <v-row class="pt-0" align="center" justify="space-between">
              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelMaster01.SLIP_NO" :label="$t('slip_no')" readonly>
                </BaseInput>
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseDatePicker v-model="modelMaster01.SLIP_DATE" :label="$t('slip_date')" default />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseSelect :label="$t('in_out_type')" v-model="modelMaster01.IO_TYPE" :lstData="lstIOType" item-text="NAME" item-value="CODE" :readonly="itemsCount > 0" />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseSelect :label="$t('slip_status')" v-model="modelMaster01.SLIP_STATUS" :lstData="lstSlipStatus" item-text="NAME" item-value="CODE" readonly />
              </v-col>
              <v-col md="4" class="pt-0">
                <BaseInput v-model="modelMaster01.CREATE_BY" :label="$t('created_by')" />
              </v-col>
            </v-row>
            <v-row class="pt-0" align="center" justify="space-between">
              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelMaster01.TRUCK_NO" :label="$t('truck_no')" />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelMaster01.CONTAINER_NO" :label="$t('container_no')" />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelMaster01.DRIVER_NAME" :label="$t('driver_name')" />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelMaster01.CONTACT_NO" :label="$t('contact_no')" />
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseDatePicker v-model="modelMaster01.DATE_IN" :label="$t('date_in')" default />
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseTimePicker v-model="modelMaster01.TIME_IN" :label="$t('time_in')" />
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseDatePicker v-model="modelMaster01.DATE_OUT" :label="$t('date_out')" default />
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseTimePicker v-model="modelMaster01.TIME_OUT" :label="$t('time_out')" />
              </v-col>
            </v-row>
            <v-row class="pt-0" align="center" justify="space-between">
              <v-col md="4" class="pt-0">
                <v-text-field v-model="modelMaster01.CONSIGNOR_NM" :label="$t('consignor')" readonly dense hide-details>
                  <template v-slot:append>
                    <BaseButton icon_type="reset" onlyIcon :disabled="modelMaster01.SLIP_STATUS == '1'" @onclick="onClearData('CUSTOMER01')" />
                    <BaseButton icon_type="find" onlyIcon :disabled="modelMaster01.SLIP_STATUS == '1'" @onclick="onPopup('CUSTOMER01')" />
                  </template>
                </v-text-field>
              </v-col>
              <v-col md="4" class="pt-0">
                <BaseInput v-model="modelMaster01.TRUCK_COMMENT" :label="$t('truck_comment')" />
              </v-col>
              <v-col md="4" class="pt-0">
                <BaseInput v-model="modelMaster01.DESCRIPTION" :label="$t('remark')" />
              </v-col>
            </v-row>
            <v-row v-show="selectedIndex01 == 0" class="pt-0" align="center" justify="space-between">
              <v-col md="1" class="pt-0" v-show="typeSite=='LGL'">
								<BaseSelect item-value="CODE" item-text="NAME" :label="$t('feet')" :lstData="lstFeet" v-model="modelMaster01.FEET" disableSearch />
              </v-col>
              <v-col offset-md="7" md="4" class="pt-0" align="right" justify="space-between">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="find" :btn_text="$t('new_detail')" @onclick="onClickButton('detailRowAddNew01')" :disabled="!(modelMaster01.SLIP_STATUS != '3'  && P_TRUCK_GROUP == 'BV' && _hasValue(modelMaster01.PK))" />
                  <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('detailRowSave01')" :disabled="!(modelMaster01.SLIP_STATUS != '3'  && P_TRUCK_GROUP == 'BV' && _hasValue(modelMaster01.PK))" />
                  <BaseButton icon_type="delete" :btn_text="$t('delete_detail')" @onclick="onClickButton('detailRowDelete01')" :disabled="!(modelMaster01.SLIP_STATUS != '3'  && P_TRUCK_GROUP == 'BV' && _hasValue(modelMaster01.PK))" />
                </v-row>
              </v-col>
            </v-row>
            <v-row class="px-0 py-0" align="center" justify="space-between">
              <v-col md="12" class="pt-0">
                <DataGridView ref="grdDetail1" :header="header1" :filter_paras="filterPara1" sel_procedure="CW_SEL_CS91020_POP01_2_NOCACHE" upd_procedure="CW_UPD_CS91020_POP01_2" :update_paras="[ 'PK', 'TLG_TRUCK_IO_M_PK', 'SEQ', 'DATE_IN', 'TIME_IN', 'DATE_OUT', 'TIME_OUT', 'E_HOURS', 'DESCRIPTION', 'TRUCK_GROUP' ]" :max_height="limitHeight" @row-updated="onCheckUpdatedGrd01" @is_process="isProcessing = $event" select_mode="MultipleHideBox" />
              </v-col>
            </v-row>
          </v-card>
          <v-card class="pa-2 pt-0" v-show="true">
            <v-row class="pt-0" align="center" justify="space-between">
              <v-col md="4" class="pt-3">
              </v-col>
              <v-col md="2" class="pt-3">
              </v-col>
              <v-col md="1" class="pt-3" align="center">
              </v-col>
              <v-col md="5" class="pt-3" align="right" justify="space-between">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="save" :btn_text="$t('update')" @onclick="onClickButton('masterSave02')" :disabled="!(modelMaster02.SLIP_STATUS == '1' && P_TRUCK_GROUP == 'OP')" />
                  <BaseButton icon_type="confirm" :btn_text="$t('can_go_out')" @onclick="onClickButton('masterComfirm02')" :disabled="!(modelMaster02.SLIP_STATUS == '1' && P_TRUCK_GROUP == 'OP')" />
                  <BaseButton icon_type="cancel" :btn_text="$t('cancel')" @onclick="onClickButton('masterCancel02')" :disabled="!(modelMaster02.SLIP_STATUS == '2' && P_TRUCK_GROUP == 'OP')" />
                </v-row>
              </v-col>
            </v-row>
            <v-row class="pt-0" align="center" justify="space-between">
              <v-col md="4" class="pt-0">
                <v-text-field v-model="modelMaster02.CONSIGNOR_NM" :label="$t('consignor')" readonly dense hide-details>
                  <template v-slot:append>
                    <BaseButton icon_type="find" onlyIcon :disabled="!(itemsCount == 0)" @onclick="onPopup('CUSTOMER01')" />
                  </template>
                </v-text-field>
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseSelect :label="$t('slip_status')" v-model="modelMaster02.SLIP_STATUS" :lstData="lstSlipStatus" item-text="NAME" item-value="CODE" readonly />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelMaster02.IO_CHARGER_NM" :label="$t('in_out_charger')" readonly>
                  <template v-slot:append>
                    <BaseButton icon_type="reset" onlyIcon :disabled="false" @onclick="onClearData('CHARGER')" />
                    <BaseButton icon_type="find" onlyIcon :disabled="false" @onclick="onPopup('CHARGER')" />
                  </template>
                </BaseInput>
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelMaster02.UPDATE_BY" :label="$t('updated_by')" />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelMaster02.CONFIRM_BY" :label="$t('confirm_by')" />
              </v-col>
            </v-row>
            <v-row class="pt-0" align="center" justify="space-between">
              <v-col md="2" class="pt-0">
                <BaseSelect :label="$t('dock_no')" v-model="modelMaster02.DOCK_NO" :lstData="lstDockNo" item-text="NAME" item-value="CODE" />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelMaster02.DEAD_LINE" :label="$t('dead_line')" />
              </v-col>
              <v-col md="4" class="pt-0">
                <BaseInput v-model="modelMaster02.L2_COMMENT" :label="$t('comment')" />
              </v-col>
              <v-col md="4" class="pt-0" align="right" justify="space-between">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="find" :btn_text="$t('new_detail')" @onclick="onShowPop2" :disabled="!(modelMaster01.SLIP_STATUS =='1' && P_TRUCK_GROUP == 'OP')" />
                  <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('detailRowSave02')" :disabled="!(modelMaster01.SLIP_STATUS =='1' && P_TRUCK_GROUP == 'OP')" />
                  <BaseButton icon_type="delete" :btn_text="$t('delete_detail')" @onclick="onClickButton('detailRowDelete02')" :disabled="!(modelMaster01.SLIP_STATUS =='1' && P_TRUCK_GROUP == 'OP')" />
                </v-row>
              </v-col>
            </v-row>
            <v-row class="px-0 py-0" align="center" justify="space-between">
              <v-col md="12" class="pt-0">
                <DataGridView ref="grdDetail2" :header="header2" :filter_paras="filterPara2" sel_procedure="CW_SEL_CS91020_POP01_4_NOCACHE" upd_procedure="CW_UPD_CS91020_POP01_4" :update_paras="[ 'PK', 'TLG_TRUCK_IO_M_PK', 'RO_DO_PK', 'SEQ', 'RO_DO_NO', 'RO_DO_TYPE', 'TOTAL_QTY', 'DESCRIPTION', 'TRUCK_GROUP' ]" :max_height="limitHeight" @is_process="isProcessing = $event" select_mode="Multiple" @setDataSource="onAfterLoadGrid()" />
              </v-col>
            </v-row>
            <Modal ref="pop2" width="1300px" :title="$t('get_ro_do_data')" @close="pop2Close">
              <template v-slot:header> </template>
              <template v-slot:body>
                <v-row class="pt-2" align="center" justify="space-between">
                  <v-col cols="4" class="pt-0">
                    <BaseSelect :label="$t('company')" v-model="pop2Company" :lstData="lstCompany" item-text="TEXT" item-value="PK" readonly />
                  </v-col>
                  <v-col cols="4" class="pt-0">
                    <BaseSelect :label="$t('biz_center')" v-model="pop2BizCenter" :lstData="lstBiz2" item-text="TEXT" item-value="PK" readonly />
                  </v-col>
                  <v-col cols="4" class="pt-0">
                    <v-row justify="end" style="margin-top: 10px">
                      <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="searcPop2" />
                    </v-row>
                  </v-col>
                </v-row>
                <v-row class="pt-0" align="center" justify="space-between">
                  <v-col cols="4" class="pt-0">
                    <BaseInput v-model="pop2SlipNo" :label="$t('ro_do_no')" />
                  </v-col>
                  <v-col cols="2" class="pt-0">
                    <BaseDatePicker :label="$t('date_from')" v-model="pop2DateForm" />
                  </v-col>
                  <v-col cols="2" class="pt-0">
                    <BaseDatePicker :label="$t('date_to')" v-model="pop2DateTo" />
                  </v-col>
                  <v-col cols="4" class="pt-0">
                    <BaseInput v-model="pop2TruckNo" :label="$t('truck_cont_no')" />
                  </v-col>
                </v-row>
                <v-row style="margin-top: 20px">
                  <v-col cols="12" class="pt-0">
                    <DataGridView ref="grdPop2Master" :header="header3" sel_procedure="CW_SEL_CS91020_POP02_1_NOCACHE" :filter_paras="filterPara3" :max_height="windowHeight * 0.4" select_mode="Multiple" @is_process="isProcessing = $event" />
                  </v-col>
                </v-row>
              </template>
            </Modal>
          </v-card>
        </v-container>
      </v-card-text>
    </v-card>
  </v-dialog>
  <AlertDialog ref="alertDialog" />
  <confirm-dialog ref="confirmDialogAll" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <partner-dialog ref="refConsignorDialog" @callBackData="callBackData" />
  <employee-dialog ref="refEmployeeDialog" @callBackData="callBackData"></employee-dialog>
</v-container>
</template>
<script>

import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import PartnerDialog from '@/components/dialog/CWPartnerDialog';
import EmployeeDialog from "@/components/dialog/EmployeeDialog";


export default {
  layout: "default",
  middleware: "user",
  
  components: {
    AlertDialog,
    ConfirmDialog,
    PartnerDialog,
    EmployeeDialog
  },

  data: () => ({
		typeSite:"",
		lstFeet:[],
		itemFeet:"0",
		header1:[],
		header2:[],
		header3:[],
    TCS_ITEM_PK: "",
    TCS_ITEM_NM: "",
    isRefresh: 0,
    dialogIsShow: false,
    selectedIndex01: 0,
    lstCompany: [],
    lstVehicleType: [],
    lstMoveStatus: [],

    lstDockNo: [],
    lstSlipStatus: [],
    lstIOType: [],

    lstBiz2: [],

    currDate: '',
    
    P_TRUCK_GROUP: null,

    modelMaster01: {
      _rowstatus: "",
      PK: null,
      TCO_COMPANY_PK: null, 
      TCO_BUSPLACE_PK: null,
      SLIP_NO: null,       
      SLIP_DATE: null,
      IO_TYPE: null,    
      DATE_IN: null,
      TIME_IN: null,
      DATE_OUT: null,
      TIME_OUT : null,
      CREATE_BY: null,
      VEHICLE_TYPE: null,
      FEET: null,
      TRUCK_NO: null,
      CONTAINER_NO: null,
      DRIVER_NAME: null,
      CONTACT_NO: null,
      SLIP_STATUS: '0',
      CONSIGNOR_NM: null,
      TRUCK_COMMENT: null, 
      DESCRIPTION: null, 
      TCO_BUSPARTNER_PK: null,     
      P_TRUCK_GROUP: null    
    },

    modelMaster02: {
      _rowstatus: "",
      PK: null,
      TCO_BUSPARTNER_PK: null,
      CONSIGNOR_NM: null, 
      SLIP_STATUS: '0',
      DOCK_NO: null,       
      DEAD_LINE: null,
      IO_CHARGER_PK: null,    
      IO_CHARGER_NM: null,
      UPDATE_BY: null,
      CONFIRM_BY: null,
      L2_COMMENT : null,
      TRUCK_GROUP: null      
    },

    
    pop2Company: null,
    pop2BizCenter: null,
    pop2SlipNo: null,
    pop2DateForm: null,
    pop2DateTo: null,
    pop2TruckNo: null,
    pop2SlipType: null,

    pop2MasterData: {
      MASTER_SLIP_PK: 0,
    },

    itemsCount: 0,
    old_mdata: {},
    objClick: "",

    f_num1: 0,
    f_num3: 0,
    f_num2: 0,
  }),
   created() {
    this.loadCommentCode();   
    this.f_num1 = this.cwCommonParam.CW_F_NUM1;
    this.f_num2 = this.cwCommonParam.CW_F_NUM2;
    this.f_num3 = this.cwCommonParam.CW_F_NUM3;      
    this.currDate = this._CurrentDate();  
   },

  computed: {
		filterPara1(){ return [this.modelMaster01.PK, this.P_TRUCK_GROUP] },
		filterPara2(){ return [this.modelMaster02.PK, this.P_TRUCK_GROUP] },
		filterPara3(){ return [ this.pop2Company, this.pop2BizCenter, this.modelMaster02.TCO_BUSPARTNER_PK, this.modelMaster01.IO_TYPE, this.pop2SlipNo, this.pop2DateForm, this.pop2DateTo, this.pop2TruckNo, ] },
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight * 0.15;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
    
  },

  mounted() {
    this.checkSite()
  },

  watch: {
    "modelMaster01.TCO_COMPANY_PK"(val) {
      this.loadBizCenterMaster();
    },
    dialogIsShow(val)
   {
     if (val)
     {       
       this.isRefresh = 0;
       if (!this._hasValue(this.modelMaster01.PK))
       {
         this.masterAddNew();
       }
       else
       {         
        this.$nextTick(() => {
          this.onControl01();
          this.onControl02();
        });   
        
       }
     }
     else
     {           
       this.modelMaster01.PK = "";
       //this.$refs.grdDetail01.Clear();
       this.$emit("callBackData", this.isRefresh);
     }
   },

  },

  methods: {
		async checkSite(){
			const dso = {
				type: "list",
				selpro: "LG_RPT_BASIC_INFO_3",
				para: [this.user.USER_ID, this.user.TCO_COMPANY_PK],
			};
			const result = await this._dsoCall(dso, "select", false);
			if (result.length > 0) {
				if (result[0].PARTNER_NAME.indexOf('LOTTE GLOBAL LOGISTICS') == 13) {
					this.typeSite = "LGL"
				};
			}
		},
    onCheckUpdatedGrd01(e, colName) {
      let item = e.data;
      if ( colName == "DATE_IN" || colName == "TIME_IN" || colName == "DATE_OUT" || colName == "TIME_OUT")
        {                
          if (this._hasValue(item.DATE_IN) && this._hasValue(item.TIME_IN) && this._hasValue(item.DATE_OUT) && this._hasValue(item.TIME_OUT) )
          {         
            let from_dt = new Date(item.DATE_IN.substring(0,4) + '-' + item.DATE_IN.substring(4,6) + '-' + item.DATE_IN.substring(6,8) + 'T' + item.TIME_IN );
            let to_dt = new Date(item.DATE_OUT.substring(0,4) + '-' + item.DATE_OUT.substring(4,6) + '-' + item.DATE_OUT.substring(6,8)  + 'T' + item.TIME_OUT);
            let diffTime = Math.abs(to_dt - from_dt);
            let qty = diffTime / (1000 * 60 * 60);
            item.E_HOURS =  qty.toFixed(2);
          }
        }     
    },


    onPopup(obj){      
      this.objClick = obj;
      switch(obj){        
        case 'CUSTOMER01':          
          this.$refs.refConsignorDialog.dialogIsShow = true;
          break;  
         case 'CHARGER':          
            this.$refs.refEmployeeDialog.multiSelectMode = false; 
            this.$refs.refEmployeeDialog.dialogIsShow = true;            
          break;          
      }
    },
    onClearData(obj)
    {    
      switch (obj){
        case 'CUSTOMER01':
          this.modelMaster01.TCO_BUSPARTNER_PK = "";
          this.modelMaster01.CONSIGNOR_NM = "";  
          this.modelMaster02.TCO_BUSPARTNER_PK = "";
          this.modelMaster02.CONSIGNOR_NM = "";        
        break;  
        case 'CHARGER':
          this.modelMaster02.IO_CHARGER_PK = "";        
          this.modelMaster02.IO_CHARGER_NM = "";      
        break;        
      }  
       
    },
    callBackData(item) {      
      if(item){    
        if (this.objClick == 'CUSTOMER01')
        {
          this.modelMaster01.TCO_BUSPARTNER_PK = item.PK;        
          this.modelMaster01.CONSIGNOR_NM = item.PARTNER_ID+" - "+item.PARTNER_NAME;        
          this.modelMaster02.TCO_BUSPARTNER_PK = item.PK;        
          this.modelMaster02.CONSIGNOR_NM = item.PARTNER_ID+" - "+item.PARTNER_NAME;    
        }  
        if (this.objClick == 'CHARGER')
        {
          console.log(item);
          this.modelMaster02.IO_CHARGER_PK = item.PK;        
          this.modelMaster02.IO_CHARGER_NM = item.FULL_NAME;                
        }     
      }
    },


    // get RI/MOV POPUP
    onShowPop2() {
      if (this.itemsCount > 0)
      {        
      }
      //this.pop2SlipNo = this.modelMaster01.SLIP_NO;
      this.$refs.pop2.show();
      this.pop2Company = this.modelMaster01.TCO_COMPANY_PK ;
      this.pop2BizCenter = this.modelMaster01.TCO_BUSPLACE_PK ;  
      this.pop2SlipType = this.modelMaster01.IO_TYPE ;

      
    },

    searcPop2() {
      this.$refs.grdPop2Master.loadData();
    },

    pop2CellDblClickData(data) {
      this.pop2MasterData = data;
    },

    pop2Close(val) {
      
      if (val) {
        if (this.$refs.grdPop2Master.getSelectRowsData().length > 0) {
            let self = this;
            let mesg = "";
            let count = 0;
            this.$refs.grdPop2Master.getSelectRowsData().forEach((entry) => {
              let idx = self.$refs.grdDetail2
                .getDataSource()
                .findIndex((d) => d["RO_DO_PK"] == entry.PK);

              if (idx >= 0) {
                count = count + 1;
                mesg = mesg + " - " + entry.SLIP_NO;
              } else {
                self.$refs.grdDetail2.addRowStruct({
                  PK: "",
                  TLG_TRUCK_IO_M_PK: this.modelMaster01.PK,
                  RO_DO_PK:  entry.PK,                 
                  SEQ: self.$refs.grdDetail2.getDataSource().length + 1,
                  RO_DO_NO: entry.SLIP_NO,
                  RO_DO_TYPE: this.modelMaster01.IO_TYPE,
                  TOTAL_QTY: entry.QTY,                 
                  DESCRIPTION: "",
                  TRUCK_GROUP: this.P_TRUCK_GROUP
                  
                });
              }
            });
          
            this.itemsCount = self.$refs.grdDetail2.getDataSource().length;
            this.$refs.grdPop2Master.Clear();

            if (count > 0) {
              this.$refs.alertDialog.showAlert(
                "warning",
                "warning",
                this.$t("can_not_add_ro_do_no") + " : (" + count + ") " + mesg
              );
            } 
            
           
        }
      }
    },


    onAfterLoadGrid() {
      this.itemsCount = this.$refs.grdDetail2.getDataSource().length;
    },


    async initHeader() {
			this.header1 = [ 
				{dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:0, width: 60 },
				{dataField: 'DATE_IN',  caption: this.$t('date_from') , allowEditing: true, dataType: 'date', width: 120},
				{dataField: 'TIME_IN',  caption: this.$t('time_from') , allowEditing: true, dataType: 'time', width: 80},
				{dataField: 'DATE_OUT',  caption: this.$t('date_to') , allowEditing: true, dataType: 'date', width: 120},
				{dataField: 'TIME_OUT',  caption: this.$t('time_to') , allowEditing: true, dataType: 'time', width: 80},
				{dataField: 'E_HOURS',caption: this.$t('charge_hours'), allowEditing: true, formatFloat:'2', width: 120 },
				{dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: true },
				{dataField: 'REF_NO',caption: this.$t('ref_no'), allowEditing: false } 
			]
			this.header2 = [ 
				{dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:0 },
				{dataField: 'RO_DO_NO',  caption: this.$t('ro_do_no') , allowEditing: false},
				{dataField: 'RO_DO_TYPE',  caption: this.$t('ro_do_type') , allowEditing: false},
				{dataField: 'TOTAL_QTY',caption: this.$t('quantity'), allowEditing: false, formatFloat:2 },
				{dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: true } 
			]
			this.header3 = [ 
				{dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:0 },
				{dataField: 'SLIP_NO',  caption: this.$t('ro_do_no') , allowEditing: false},
				{dataField: 'SLIP_DATE',  caption: this.$t('ro_do_date') , allowEditing: false},
				{dataField: 'TRUCK_NO',caption: this.$t('truck_cont_no'), allowEditing: false },
				{dataField: 'INCOME_STATUS',caption: this.$t('ro_do_status'), allowEditing: false },
				{dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, formatFloat: 0 },
				{dataField: 'PARTNER_NAME',caption: this.$t('partner_name'), allowEditing: false } 
			]
		},
    async loadCommentCode() {
      this.isProcessing = true;
      let param = [this.user.PK];
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);
      let lstCommoncode = await this._getCommonCode2(["CS0031", "CS0028","CS0033"],this.user.TCO_COMPANY_PK);
      this.lstVehicleType = lstCommoncode[0];
      this.lstDockNo = lstCommoncode[1];
      this.lstFeet = lstCommoncode[2];
			this.initHeader();
    },

    async loadBizCenterMaster() {
      this.isProcessing = true;
      let param = [this.modelMaster01.TCO_COMPANY_PK];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBiz2 = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    hideMasterLayoutDetail(val) {

        this.itemsCount = 0;
        this.modelMaster01._rowstatus = "i";
        this.modelMaster01.PK = null;
        this.modelMaster01.SLIP_NO = '';
        this.modelMaster01.SLIP_DATE = this.currDate;
        //this.modelMaster01.IO_TYPE = null;  
        this.modelMaster01.DATE_IN = null;
        this.modelMaster01.TIME_IN = null;
        this.modelMaster01.DATE_OUT = null;
        this.modelMaster01.TIME_OUT = null;
        this.modelMaster01.CREATE_BY = null;
        // this.modelMaster01.VEHICLE_TYPE = null;
        this.modelMaster01.TRUCK_NO = null;
        this.modelMaster01.DRIVER_NAME = null;
        this.modelMaster01.CONTACT_NO = null;
        this.modelMaster01.SLIP_STATUS = '0';
        this.modelMaster01.CONSIGNOR_NM = null;
        this.modelMaster01.TRUCK_COMMENT = null;
        this.modelMaster01.DESCRIPTION = null;
        this.modelMaster01.TCO_BUSPARTNER_PK = "";

        this.modelMaster02._rowstatus = "i";
        this.modelMaster02.PK = null;
        this.modelMaster02.TCO_BUSPARTNER_PK = null;
        this.modelMaster02.CONSIGNOR_NM = null; 
        this.modelMaster02.SLIP_STATUS = '0';
        this.modelMaster02.DOCK_NO = null;
        this.modelMaster02.DEAD_LINE = null;
        this.modelMaster02.IO_CHARGER_PK = null;
        this.modelMaster02.IO_CHARGER_NM = null;
        this.modelMaster02.UPDATE_BY = null;
        this.modelMaster02.CONFIRM_BY = null;
        this.modelMaster02.L2_COMMENT = null;

        if (this.$refs.grdDetail1) {
          this.$refs.grdDetail1.Clear();
        }
        if (this.$refs.grdDetail2) {
          this.$refs.grdDetail2.Clear();
        }

    },

    async onControl01(type = "select") {
      if (type == "update") {
        if (this.modelMaster01.PK) {
          this.modelMaster01._rowstatus = "u";
        } else {
          this.modelMaster01._rowstatus = "i";
        }
      }

      if (type == "delete") {
        this.modelMaster01._rowstatus = "d";
      }

      const dso = {
        type: "control",
        selpro: "CW_SEL_CS91020_POP01_1_NOCACHE",
        updpro: "CW_UPD_CS91020_POP01_1",
        para: [this.modelMaster01.PK],
        elname: [ "_rowstatus", "PK", "TCO_COMPANY_PK", "TCO_BUSPLACE_PK", "SLIP_NO", "SLIP_DATE", "IO_TYPE", "DATE_IN", "TIME_IN", "DATE_OUT", "TIME_OUT ", "CREATE_BY", "VEHICLE_TYPE", "TRUCK_NO", "CONTAINER_NO", "DRIVER_NAME", "CONTACT_NO", "SLIP_STATUS", "CONSIGNOR_NM", "TRUCK_COMMENT", "DESCRIPTION", "TCO_BUSPARTNER_PK", "TRUCK_GROUP","FEET" ],
        data: this.modelMaster01,
      };
    
      //"update"
      let row = await this._dsoCall(
        dso,
        type == "select" ? "select" : "update",
        false
      );
      if (row) {
        // let oldPK =

        this.modelMaster01 = {
          ...row,
        };

        if (type === "select") {
          this.$refs.grdDetail1.loadData();
          //this.$refs.grdDetail2.loadData();
        } else if (type === "update") {
          //update parent pk  all row
          this.isRefresh = 1;
          let newPK = this.modelMaster01.PK;
          this.$refs.grdDetail1.setValueColumnIfNull("P_TLG_TRUCK_IO_M_PK",newPK);          
          this.$refs.grdDetail1.saveData();
        } else if (type === "delete") {
          this.isRefresh = 1;
          //update status   all row
          //this.$refs.grdStorage.saveData()
          this.modelMaster01.PK = "";
          this.$refs.grdDetail1.Clear();
         
        }
      }
    },
    async onControl02(type = "select") {
      if (type == "update") {
        if (this.modelMaster01.PK) {
          this.modelMaster02._rowstatus = "u";
        } else {
          this.modelMaster02._rowstatus = "i";
        }
      }

      if (type == "delete") {
        this.modelMaster02._rowstatus = "d";
      }

      const dso = {
        type: "control",
        selpro: "CW_SEL_CS91020_POP01_3_NOCACHE",
        updpro: "CW_UPD_CS91020_POP01_3",
        para: [this.modelMaster01.PK],
        elname: [
          "_rowstatus",
          "PK",
          "TCO_BUSPARTNER_PK", 
          "CONSIGNOR_NM", 
          "SLIP_STATUS",
          "DOCK_NO", 
          "DEAD_LINE",
          "IO_CHARGER_PK",
          "IO_CHARGER_NM",
          "UPDATE_BY",
          "CONFIRM_BY",
          "L2_COMMENT",
          "TRUCK_GROUP",
        ],
        data: this.modelMaster02,
      };
    
      //"update"
      let row = await this._dsoCall(dso, type == "select" ? "select" : "update", false );
      if (row) {
        this.modelMaster02 = {...row};
        this.modelMaster02.TRUCK_GROUP = this.P_TRUCK_GROUP;
        if (type === "select") {
          this.$refs.grdDetail2.loadData();
        } else if (type === "update") {
          this.isRefresh = 1;
          let newPK = this.modelMaster01.PK;
          this.$refs.grdDetail2.setValueColumnIfNull("P_TLG_TRUCK_IO_M_PK",newPK);          
          this.$refs.grdDetail2.saveData();       
        }
      }
    },

    masterAddNew() {
      this.hideMasterLayoutDetail();
    },

    masterSave01() {
      this.onControl01("update");
    },

    masterSave02() {
      this.onControl02("update");
    },

    async onProcess01(p_action) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS91020_L1_CONFIRM",
        para: [p_action, this.modelMaster01.PK, this.P_TRUCK_GROUP],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success", "success", "", 5000);
        this.isRefresh = 1;
        this.onControl01();
        this.onControl02();
      }
    },

    async onProcess02(p_action) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS91020_L2_CONFIRM",
        para: [p_action, this.modelMaster01.PK, this.P_TRUCK_GROUP],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success", "success", "", 5000);
        this.isRefresh = 1;
        this.onControl01();
        this.onControl02();
      }
    },

    onMasterDelete() {
      this.onControl01("delete");
    },
   
    
    onAddNewDetail01() {
                this.$refs.grdDetail1.addRowStruct({
                  PK: "",
                  TLG_TRUCK_IO_M_PK: this.modelMaster01.PK,                 
                  SEQ: this.$refs.grdDetail1.getDataSource().length + 1,
                  DATE_IN: null,
                  TIME_IN: null,
                  DATE_OUT: null,
                  TIME_OUT: null,
                  E_HOURS: 0,
                  DESCRIPTION: null,
                  TRUCK_GROUP: this.P_TRUCK_GROUP
                  
                });
    },

     onClickButton(obj) {
       if (obj != 'btnAgreeCF')
       {
         this.objClick = obj;     
       }
      
      switch (obj) {                    
        case "masterAddNew":         
            this.masterAddNew();
          break; 
        case "masterSave01":            
            this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_save"));
          break;                   
        case "masterDelete01":  
            this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_delete"));
          break;  
        case "masterComfirm01":  
            this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_confirm_this_slip"));
          break; 
        case "masterCancel01":  
            this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_cancel_this_slip"));
          break;
        case "masterOutGo01":  
            this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_allow_out_go"));
        break; 
        
        case "masterSave02":            
            this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_save"));
          break;                   
        case "masterComfirm02":  
            this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_confirm_this_slip"));
          break; 
        case "masterCancel02":  
            this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_cancel_this_slip"));
          break;
        
        case "detailRowAddNew01":         
            this.onAddNewDetail01();
        break; 
        case "detailRowSave01":  
            this.$refs.grdDetail1.saveData();  
        break; 
        case "detailRowDelete01":  
            this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_delete"));
        break; 

        case "detailRowSave02":  
            this.$refs.grdDetail2.saveData();  
        break; 
        case "detailRowDelete02":  
            this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_delete"));
        break;


        case "btnAgreeCF":    
          switch (this.objClick){ 
            case "masterSave01":               
              this.masterSave01();
            break;                   
            case "masterDelete01":  
                this.onMasterDelete();
              break;  
            case "masterComfirm01":  
                this.onProcess01("CONFIRM");
              break; 
            case "masterCancel01":  
                this.onProcess01("CANCEL");
              break;
            case "masterOutGo01":  
                this.onProcess01("OUT_GO");
            break; 

            case "masterSave02":               
              this.masterSave02();
            break;                   
            case "masterComfirm02":  
                this.onProcess02("CONFIRM");
              break; 
            case "masterCancel02":  
                this.onProcess02("CANCEL");
              break;
            
            case "detailRowDelete01":
              this.$refs.grdDetail1.deleteRows();
              //this.$refs.grdDetail1.saveData();          
            break;
            case "detailRowDelete02":
              this.$refs.grdDetail2.deleteRows();
            break;  
            
          } 
          
          break;        
      }
    },


      async onReport(PK, TCO_BUSPLACE_PK) {
        let p_param = [PK];
        let report_no = "01";
        let report_path = "";
        let report_name = "";      
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/70/rpt_CS90050_01.xlsx"; 
            report_name = "rpt_CS90050_01.xlsx"; 


            excel = [
              //sheet1
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:P3", proc: "CW_RPT_BUSPLACE_INFO", params: [TCO_BUSPLACE_PK]  },//header
                  { range: "A5:P17", proc: "CW_RPT_CS90050_01_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 15, proc: "CW_RPT_CS90050_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"],
                  }
                ],
              },
            ];

            break;
          }

          default: report_path=""; break;
        }

        if(!report_path) {
          this.showNotification(
              "danger",
              this.$t("please_select_report"),
              "",
              4000
            );
          return;
        }

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
        if(res){
          this._ExcelSaveAs(res, report_name);         
        } else {
          
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
        }

      },

  },
};
</script>
