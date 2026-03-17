<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-dialog id="delivery_request" max-width="1600" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('delivery_request') }}
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-card-text class="pa-0">
        <v-container>
          <v-card class="pa-2 pt-0" v-show="true">
            <v-row class="pt-0" align="center" justify="space-between">
              <v-col md="2" class="pt-3">
                <BaseSelect :label="$t('company')" v-model="modelMaster01.TCO_COMPANY_PK" :lstData="lstCompany" item-text="TEXT" item-value="PK" />
              </v-col>
              <v-col md="4" class="pt-3">
                <BaseSelect :label="$t('biz_center')" v-model="modelMaster01.TCO_BUSPLACE_PK" :lstData="lstBiz2" item-text="TEXT" item-value="PK" />
              </v-col>
              <v-col md="1" class="pt-3" align="center">
              </v-col>

              <v-col md="5" class="pt-3" align="right" justify="space-between">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="add_new" :btn_text="$t('new')" @onclick="onClickButton('masterAddNew')" />
                  <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('masterSave01')" :disabled="(modelMaster01.SLIP_STATUS == '3')" />
                  <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButton('masterDelete01')" :disabled="(modelMaster01.SLIP_STATUS == '3')" />
                  <BaseButton icon_type="confirm" :btn_text="$t('confirm')" @onclick="onClickButton('masterComfirm01')" :disabled="(modelMaster01.SLIP_STATUS == '3')" />
                  <BaseButton icon_type="cancel" :btn_text="$t('cancel')" @onclick="onClickButton('masterCancel01')" :disabled="!(modelMaster01.SLIP_STATUS == '3')" />
                </v-row>
              </v-col>
            </v-row>

            <v-row class="pt-0" align="center" justify="space-between">
              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelMaster01.SLIP_NO" :label="$t('slip_no')" readonly>
                </BaseInput>
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseDatePicker v-model="modelMaster01.SLIP_DATE" :label="$t('slip_date')" default />
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseSelect :label="$t('slip_status')" v-model="modelMaster01.SLIP_STATUS" :lstData="lstSlipStatus" item-text="NAME" item-value="CODE" readonly />
              </v-col>

              <v-col md="2" class="pt-0">
                <BaseSelect :label="$t('deli_status')" v-model="modelMaster01.DELI_STATUS" :lstData="lstDeliStatus" item-text="NAME" item-value="CODE" readonly />
              </v-col>
              <v-col md="4" class="pt-0">
                <BaseInput v-model="modelMaster01.DESCRIPTION" :label="$t('remark')" />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelMaster01.CREATE_BY" :label="$t('created_by')" readonly />
              </v-col>
            </v-row>
            <v-row class="pt-0" align="center" justify="space-between">
              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelMaster01.ORD_NO_STR_CD" :label="$t('ord_no_str_no')" readonly />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelMaster01.ORD_SLIP_NO" :label="$t('ord_slip_no')" readonly />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelMaster01.TLG_WMS_VENDOR_NM" :label="$t('vendor')" readonly>
                  <template v-slot:append>
                    <BaseButton icon_type="reset" onlyIcon :disabled="false" @onclick="onClearVendor()" />
                    <BaseButton icon_type="find" onlyIcon :disabled="false" @onclick="onClick01('vendor')" />
                  </template>
                </BaseInput>
              </v-col>
              <v-col md="6" class="pt-0">

              </v-col>
            </v-row>
            <BaseTabs>
              <BaseTab :name="$t('tab_detail')">
                <v-row v-show="selectedIndex01 == 0" class="pt-0" align="center" justify="space-between">
                  <v-col md="4" class="pt-0" align="right" justify="space-between">

                  </v-col>
                  <v-col md="2" class="pt-0">
                    <BaseInput v-model="P_ITEM_SEARCH" :label="$t('item_search')" @keyPressEnter="$refs.grdDetail1.loadData()" />
                  </v-col>

                  <v-col md="6" class="pt-0" align="right" justify="space-between">
                    <v-row justify="end" class="mr-1">

                      <BaseButton icon_type="find" :btn_text="$t('new_detail')" @onclick="onClickButton('detailRowAddNew01')" :disabled="!(modelMaster01.SLIP_STATUS != '3' && _hasValue(modelMaster01.PK))" v-show="false" />
                      <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('detailRowSave01')" :disabled="!(modelMaster01.SLIP_STATUS != '3' && _hasValue(modelMaster01.PK))" />
                      <BaseButton icon_type="delete" :btn_text="$t('delete_detail')" @onclick="onClickButton('detailRowDelete01')" :disabled="!(modelMaster01.SLIP_STATUS != '3'  && _hasValue(modelMaster01.PK))" v-show="false" />
                    </v-row>
                  </v-col>
                </v-row>
                <v-row class="px-0 py-0" align="center" justify="space-between">
                  <v-col md="4" class="pt-0">
                    <DataGridView ref="grdDetail2" :header="header2" :filter_paras="[modelMaster01.PK]" sel_procedure="CW_SEL_CS95050_POP01_3_NOCACHE" upd_procedure="" :update_paras="[                                               
                          ]" :max_height="limitHeight" @is_process="isProcessing = $event" select_mode="Single" @cellClick="onCellClickgrdDetail2" @setDataSource="onAfterLoadStore()" />
                  </v-col>
                  <v-col md="8" class="pt-0">
                    <DataGridView ref="grdDetail1" :header="header1" :filter_paras="[modelMaster01.PK, P_TLG_WMS_TD_STORE_PK, P_ITEM_SEARCH]" sel_procedure="CW_SEL_CS95050_POP01_2_NOCACHE" upd_procedure="CW_UPD_CS95050_POP01_2" :update_paras="[ 'PK', 'SEQ', 'STORE_ID', 'ITEM_CODE', 'ITEM_NAME', 'QTY', 'UNIT_CBM', 'DELI_CBM', 'DESCRIPTION', 'TLG_WMS_TD_REQ_M_PK', 'TLG_WMS_TD_STORE_PK', 'TLG_IT_ITEM_PK', ]" :max_height="limitHeight" @row-updated="onCheckUpdatedGrd01" @is_process="isProcessing = $event" select_mode="MultipleHideBox" />
                  </v-col>
                </v-row>
              </BaseTab>
              <BaseTab :name="$t('tab_import')">
                <v-row v-show="selectedIndex01 == 0" class="pt-0" align="center" justify="space-between">
                  <v-col md="4" class="pt-0" align="right" justify="space-between" v-show="(this.modelMaster01.SLIP_STATUS != '3' && this._hasValue(this.modelMaster01.PK)) ">
                    <GwImportExcelFile :label="$t('import_excel')" :impTempFile="imp_template_file" :impProc="imp_store_prod" :impStartRow="4" :impEndCol="impEndCol" :impAddParam="impAddParam" @onAfterImport="onAfterImport"></GwImportExcelFile>
                  </v-col>

                  <v-col md="6" class="pt-0" align="right" justify="space-between">
                  </v-col>
                </v-row>
                <v-row class="px-0 py-0" align="center" justify="space-between">
                  <v-col md="12" class="pt-0">
                    <DataGridView ref="grdImport" column-resizing-mode="widget" :header="header3" :filter_paras="[modelMaster01.PK]" sel_procedure="CW_SEL_CS95050_POP01_IMP_01_NC" upd_procedure="" :update_paras="[ ]" :max_height="limitHeight" @row-updated="onCheckUpdatedGrd01" @is_process="isProcessing = $event" select_mode="MultipleHideBox" @setDataSource="onAfterLoadImport()" />
                  </v-col>
                </v-row>
              </BaseTab>
            </BaseTabs>
          </v-card>
        </v-container>
      </v-card-text>
    </v-card>
  </v-dialog>
  <AlertDialog ref="alertDialog" />
  <confirm-dialog ref="confirmDialogAll" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <partner-dialog ref="refConsignorDialog" @callBackData="callBackData" />
  <employee-dialog ref="refEmployeeDialog" @callBackData="callBackData"></employee-dialog>

  <DynamicDialog ref="refDynamicDialog" :companyPK="user.TCO_COMPANY_PK" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="receiveData01" :dialogKey="dialogKey" :multiSelectMode="multiSelectMode"></DynamicDialog>
	
</v-container>
</template>
<script>

import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import PartnerDialog from '@/components/dialog/CWPartnerDialog';
import EmployeeDialog from "@/components/dialog/EmployeeDialog";
import DynamicDialog from '@/components/dialog/DynamicDialog';

export default {
  layout: "default",
  middleware: "user",
  
  components: {
    AlertDialog,
    ConfirmDialog,
    PartnerDialog,
    EmployeeDialog,
    DynamicDialog,
  },

  data: () => ({
		multiSelectMode: false,
    dialogKey: 0,
    moreParas: null,
    autoSearch: false,
    procedure: "",
    codeLabel: "",
    nameLabel: "",
    dialogTitle: "",
    dynamicHeader: [],
    header1: [],    
    header2: [],
    header3: [],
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
    lstDeliStatus: [],
    lstYesNo: [],
    lstOutStatus: [],

    lstBiz2: [],

    currDate: '',
    

    modelMaster01: {
      _rowstatus: "",
      PK: null,
      TCO_COMPANY_PK: null, 
      TCO_BUSPLACE_PK: null,
      SLIP_NO: null,       
      SLIP_DATE: null,
      DELI_STATUS: null,    
      CREATE_BY: null,    
      SLIP_STATUS: '1',
      DESCRIPTION: null,
			ORD_NO_STR_CD: "",
			ORD_SLIP_NO: "",
			TLG_WMS_VENDOR_PK: null,
			TLG_WMS_VENDOR_NM: "",
    },

    DF_TCO_BUSPLACE_PK: null,

    modelSet: {
      STORE_ID: "",
      STORE_NAME: "",
      STORE_PK: ""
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
    f_num2: 0,
    f_num3: 0,
    f_num4: 0,
    f_num5: 0,
    f_num6: 0,

	
		imp_template_file: 'report/CS/95/rpt_CS95050_imp_01.xlsx',
		imp_store_prod: 'CW_PRO_CS95050_POP01_IMP_01',
		impEndCol: 53,
		imp_execkey1:'',

    P_TLG_WMS_TD_STORE_PK: null,
    P_ITEM_SEARCH: null,
  }),
   created() {  
    this.lstYesNo = [{ CODE: "Y", NAME: this.$t("yes") }, { CODE: "N", NAME: this.$t("no") }];
    this.f_num1 = this.cwCommonParam.CW_F_NUM1;
    this.f_num2 = this.cwCommonParam.CW_F_NUM2;
    this.f_num3 = this.cwCommonParam.CW_F_NUM3;      
    this.f_num4 = this.cwCommonParam.CW_F_NUM4;
    this.f_num5 = this.cwCommonParam.CW_F_NUM5;
    this.f_num6 = this.cwCommonParam.CW_F_NUM6;
    
    this.currDate = this._CurrentDate();  
    this.initHeader();
    this.imp_execkey1 = this._uniqueID();
    this.P_TLG_WMS_TD_STORE_PK = null;
    this.P_ITEM_SEARCH = null;
   },

  computed: {
    impAddParam() {
			return [this.modelMaster01.PK, this.imp_execkey1]
		},
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight * 0.6;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
    
  },

  mounted() {
    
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
		onClearVendor(){
			this.modelMaster01.TLG_WMS_VENDOR_NM = ""
			this.modelMaster01.TLG_WMS_VENDOR_PK = null
		},
    initHeader(){
      this.header1 = [
        { dataField: 'PK', caption: this.$t('pk'), visible: false, },
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, },       
        { dataField: 'STORE_ID', caption: this.$t('store_id'), allowEditing: false},
        { dataField: 'STORE_NAME', caption: this.$t('store_name'), allowEditing: false, visible: false},            
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, },  
        { dataField: 'QTY', caption: this.$t('req_qty'), allowEditing: false, formatFloat: this.f_num2, summaryType: 'sum'  },      
				{ dataField: 'SCH_QTY', caption: this.$t('sch_qty'), allowEditing: false, formatFloat: this.f_num2, summaryType: 'sum'  },  
        { dataField: 'UNIT_CBM', caption: this.$t('unit_cbm'), allowEditing: false, formatFloat: this.f_num6 },
        { dataField: 'DELI_CBM', caption: this.$t('deli_cbm'), allowEditing: false, formatFloat: this.f_num6, summaryType: 'sum'  },        
        { dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: true, bgColor: 'yellow'},
        
        { dataField: 'TLG_WMS_TD_REQ_M_PK', caption: this.$t('tlg_do_di_m_pk'), visible: false, },        
        { dataField: 'TLG_WMS_TD_STORE_PK', caption: 'tlg_ro_d_pk', visible: false, },   
        { dataField: 'TLG_IT_ITEM_PK', caption: this.$t('tlg_it_item_pk'), visible: false, },
      ]
      this.header2 = [
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, width: 30 },       
        { dataField: 'STORE_ID', caption: this.$t('store_id'), allowEditing: false, width: 80,},      
        { dataField: 'STORE_NAME', caption: this.$t('store_name'), allowEditing: false, width: 150, },
        { dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, formatFloat: this.f_num2  },            
				{ dataField: 'SCH_QTY', caption: this.$t('sch_qty'), allowEditing: false, formatFloat: this.f_num2  },             
        { dataField: 'DELI_CBM', caption: this.$t('deli_cbm'), allowEditing: false, formatFloat: this.f_num6  },        
        { dataField: 'TLG_WMS_TD_REQ_M_PK', caption: this.$t('tlg_do_di_m_pk'), visible: false, },        
        { dataField: 'TLG_WMS_TD_STORE_PK', caption: 'tlg_ro_d_pk', visible: false, },   
      ]
      this.header3= [
        { dataField: 'PK', caption: this.$t('pk'), visible: false, },
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, width: 50, fixed: true },                    
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, width: 80, fixed: true },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, width: 150, fixed: true },  
        { dataField: 'C1', caption: this.$t('c1'), allowEditing: false, width: 80}, 
        { dataField: 'C2', caption: this.$t('c2'), allowEditing: false, width: 80}, 
        { dataField: 'C3', caption: this.$t('c3'), allowEditing: false, width: 80}, 
        { dataField: 'C4', caption: this.$t('c4'), allowEditing: false, width: 80}, 
        { dataField: 'C5', caption: this.$t('c5'), allowEditing: false, width: 80}, 
        { dataField: 'C6', caption: this.$t('c6'), allowEditing: false, width: 80}, 
        { dataField: 'C7', caption: this.$t('c7'), allowEditing: false, width: 80}, 
        { dataField: 'C8', caption: this.$t('c8'), allowEditing: false, width: 80}, 
        { dataField: 'C9', caption: this.$t('c9'), allowEditing: false, width: 80}, 
        { dataField: 'C10', caption:this.$t('c10'), allowEditing: false, width: 80}, 
        { dataField: 'C11', caption: this.$t('c11'), allowEditing: false, width: 80}, 
        { dataField: 'C12', caption: this.$t('c12'), allowEditing: false, width: 80}, 
        { dataField: 'C13', caption: this.$t('c13'), allowEditing: false, width: 80}, 
        { dataField: 'C14', caption: this.$t('c14'), allowEditing: false, width: 80}, 
        { dataField: 'C15', caption: this.$t('c15'), allowEditing: false, width: 80}, 
        { dataField: 'C16', caption: this.$t('c16'), allowEditing: false, width: 80}, 
        { dataField: 'C17', caption: this.$t('c17'), allowEditing: false, width: 80}, 
        { dataField: 'C18', caption: this.$t('c18'), allowEditing: false, width: 80}, 
        { dataField: 'C19', caption: this.$t('c19'), allowEditing: false, width: 80}, 
        { dataField: 'C20', caption: this.$t('c20'), allowEditing: false, width: 80}, 
        { dataField: 'C21', caption: this.$t('c21'), allowEditing: false, width: 80}, 
        { dataField: 'C22', caption: this.$t('c22'), allowEditing: false, width: 80}, 
        { dataField: 'C23', caption: this.$t('c23'), allowEditing: false, width: 80}, 
        { dataField: 'C24', caption: this.$t('c24'), allowEditing: false, width: 80}, 
        { dataField: 'C25', caption: this.$t('c25'), allowEditing: false, width: 80}, 
        { dataField: 'C26', caption: this.$t('c26'), allowEditing: false, width: 80}, 
        { dataField: 'C27', caption: this.$t('c27'), allowEditing: false, width: 80}, 
        { dataField: 'C28', caption: this.$t('c28'), allowEditing: false, width: 80}, 
        { dataField: 'C29', caption: this.$t('c29'), allowEditing: false, width: 80}, 
        { dataField: 'C30', caption: this.$t('c30'), allowEditing: false, width: 80}, 
        { dataField: 'C31', caption: this.$t('c31'), allowEditing: false, width: 80}, 
        { dataField: 'C32', caption: this.$t('c32'), allowEditing: false, width: 80}, 
        { dataField: 'C33', caption: this.$t('c33'), allowEditing: false, width: 80}, 
        { dataField: 'C34', caption: this.$t('c34'), allowEditing: false, width: 80}, 
        { dataField: 'C35', caption: this.$t('c35'), allowEditing: false, width: 80}, 
        { dataField: 'C36', caption: this.$t('c36'), allowEditing: false, width: 80}, 
        { dataField: 'C37', caption: this.$t('c37'), allowEditing: false, width: 80}, 
        { dataField: 'C38', caption: this.$t('c38'), allowEditing: false, width: 80}, 
        { dataField: 'C39', caption: this.$t('c39'), allowEditing: false, width: 80}, 
        { dataField: 'C40', caption: this.$t('c40'), allowEditing: false, width: 80}, 
        { dataField: 'C41', caption: this.$t('c41'), allowEditing: false, width: 80}, 
        { dataField: 'C42', caption: this.$t('c42'), allowEditing: false, width: 80}, 
        { dataField: 'C43', caption: this.$t('c43'), allowEditing: false, width: 80}, 
        { dataField: 'C44', caption: this.$t('c44'), allowEditing: false, width: 80}, 
        { dataField: 'C45', caption: this.$t('c45'), allowEditing: false, width: 80}, 
        { dataField: 'C46', caption: this.$t('c46'), allowEditing: false, width: 80}, 
        { dataField: 'C47', caption: this.$t('c47'), allowEditing: false, width: 80}, 
        { dataField: 'C48', caption: this.$t('c48'), allowEditing: false, width: 80}, 
        { dataField: 'C49', caption: this.$t('c49'), allowEditing: false, width: 80}, 
        { dataField: 'C50', caption: this.$t('c50'), allowEditing: false, width: 80},                 
        { dataField: 'TLG_WMS_TD_REQ_M_PK', caption: this.$t('tlg_do_di_m_pk'), visible: false, },         
        { dataField: 'TLG_IT_ITEM_PK', caption: this.$t('tlg_it_item_pk'), visible: false, },
      ]        
    },
    onAfterLoadStore() {
      this.P_TLG_WMS_TD_STORE_PK = null;
      this.P_ITEM_SEARCH = null;
    },
    onAfterLoadImport() {
      //this.$refs.grdImport.refresh();
    },
    
    onAfterImport() {
      this.onProcessImport();
    },

    async onProcessImport() {
    
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS95050_POP01_IMP_02",
        para: [this.modelMaster01.PK, this.imp_execkey1]
      };
      const result = await this._dsoCall(dso, "process", false);
      var color_msg = result[0].ERRCODE != '0' ? "warning" : "success";
      this.showNotification(color_msg, this.$t(result[0].ERRCODE) + ": " + result[0].ERRMSG, "", 5000);
      if (result[0].ERRCODE == '0') 
      {
        this.$refs.grdDetail2.loadData();
        this.$refs.grdDetail1.loadData();
        this.$refs.grdImport.loadData();
      }
      this.imp_execkey1 = this._uniqueID();
      //this.isRefresh = 1;      
      //this.On_CrtPop(this.POP_DATA.PK);
    },
    async receiveData01(data, key){
			switch (key) {
				case 1:
					if(data){
						this.modelMaster01.TLG_WMS_VENDOR_PK = data.PK
						this.modelMaster01.TLG_WMS_VENDOR_NM = data.VEN_CD + " * "+ data.VEN_NM
					}	
					break;
			
				default:
					break;
			}
		},
    onClick01(action) {
      switch (action) {
        case "search":
          this.$refs.grdImport.loadData();
          break;
        case "vendor":
					this.dynamicHeader = [
						{ dataField: "VEN_CD", caption: this.$t("vendor_nm"), }, 
						{ dataField: "VEN_NM", caption: this.$t("vendor_cd"), }, 
						{ dataField: "PK", caption: this.$t("pk"), visible: false}, 
					];
					this.dialogTitle = this.$t("select_vendor");
					this.codeLabel = this.$t("vendor_code");
					this.nameLabel = this.$t("vendor_code");
					this.procedure = "CW_SEL_CS95050_POP01_4_NOCACHE";
					this.autoSearch = true;
					this.dialogKey = 1
					this.multiSelectMode = false
					this.$refs.refDynamicDialog.dialogIsShow = true;
          break;
      }
    },

    onCellClickgrdDetail2(_event){
      this.P_TLG_WMS_TD_STORE_PK = _event.data.TLG_WMS_TD_STORE_PK;
      this.$refs.grdDetail1.loadData();
    },

    onShowStore() {      
			this.objClick = 'STORE_M'
            this.$refs.refGetStoreDialog.P_TCO_BUSPARTNER_PK = '';
            this.$refs.refGetStoreDialog.P_CONSIGNOR_NM = '';        
            this.$refs.refGetStoreDialog.dialogIsShow = true;                                              
		},
		onClearStore() {      
			this.modelSet.STORE_ID = "";
			this.modelSet.STORE_ID = "";
			this.modelSet.STORE_PK = "";
		}, 
		onSetStore() {      
			this.$refs.grdDetail1.setCellSelected("TLG_WMS_TD_STORE_PK",this.modelSet.STORE_PK);
			this.$refs.grdDetail1.setCellSelected("STORE_ID",this.modelSet.STORE_ID);
		}, 

		callBackStoreData(item) {
		if (item) {
			if ( this.objClick == 'STORE_D')
			{
			//this.$refs.grdDetail1.setCellValue("TCS_ITEM_PK",item.TLG_IT_ITEM_PK,this.cellDblClickGrdDetail.data.TLG_RO_IN_REQ_DD_PK, "TLG_RO_IN_REQ_DD_PK");
			//this.$refs.grdDetail1.setCellValue("TCS_ITEM_NM",item.ITEM_CODE + '-' + item.ITEM_NAME,this.cellDblClickGrdDetail.data.TLG_RO_IN_REQ_DD_PK, "TLG_RO_IN_REQ_DD_PK");
			}
			else if (this.objClick == 'STORE_M')                                       
			{			
				this.modelSet.STORE_ID = item[0].STORE_ID;
				this.modelSet.STORE_NAME = item[0].STORE_ID + '-' + item[0].STORE_NAME;
				this.modelSet.STORE_PK = item[0].PK;
			}
		}
		},

    onCheckUpdatedGrd01(e, colName) {
      this.InputProcess(e.data, colName);
    },

    InputProcess(item, col) {
      let dTOTAL_WEIGHT = 0;
      let dDELI_CBM = 0;

      if (col == "QTY") {
        dTOTAL_WEIGHT = Number(item.WEIGHT_UNIT) * Number(item.QTY);
        dDELI_CBM = Number(item.UNIT_CBM) * Number(item.QTY);
        item.TOTAL_WEIGHT = dTOTAL_WEIGHT;
        item.DELI_CBM = dDELI_CBM;
      }
      else if (col == "UNIT_CBM") {
        dDELI_CBM = Number(item.UNIT_CBM) * Number(item.QTY);
        item.DELI_CBM = dDELI_CBM;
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
        }             
      }
    },

    callBackROStockItem(objData) {
      if (objData) {

        var objDataDetail = this.$refs.grdDetail1.getDataSource();

        objData.forEach(item => {
          var p_status = "I";
          objDataDetail.forEach((row) => {
            if (item.TLG_DO_D_PK == row.TLG_DO_D_PK && item.TLG_WMS_TD_STORE_PK == row.TLG_WMS_TD_STORE_PK) {
              p_status = "U";
              row.QTY = row.QTY + item.BALANCE;            
              row._rowstatus = 'u';
            }
          });
          if (p_status == 'I') {

            let insertRow = {};
            insertRow.PK = this._uniqueID();
            insertRow.TLG_WMS_TD_REQ_M_PK = this.modelMaster01.PK;
         
            insertRow.TLG_WMS_TD_STORE_PK = item.TLG_WMS_TD_STORE_PK;
            insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;

            insertRow.SEQ = this.$refs.grdDetail1.getDataSource().length + 1;
    
            insertRow.STORE_ID = item.STORE_ID;          
            insertRow.CATEROGY = item.CATEROGY;
            insertRow.ITEM_CODE = item.ITEM_CODE;
            insertRow.ITEM_NAME = item.ITEM_NAME;
            insertRow.QTY = item.BALANCE_QTY;
            
            insertRow.UNIT_CBM = item.UNIT_CBM;
            insertRow.DELI_CBM = item.DELI_CBM;
          
            insertRow.DESCRIPTION = "";

            this.InputProcess(insertRow, 'QTY')
            
            this.$refs.grdDetail1.addRowStruct(insertRow);

          }

        });
      }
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
      this.modelMaster01.TCO_BUSPLACE_PK = this.DF_TCO_BUSPLACE_PK;
      this.isProcessing = false;
    },

    hideMasterLayoutDetail(val) {

        this.itemsCount = 0;
        this.modelMaster01._rowstatus = "i";
        this.modelMaster01.PK = null;
        this.modelMaster01.SLIP_NO = '';
        this.modelMaster01.SLIP_DATE = this.currDate;        
        this.modelMaster01.DELI_STATUS = 'WAITING';                  
        this.modelMaster01.SLIP_STATUS = '1';
        this.modelMaster01.DESCRIPTION = null;
        this.modelMaster01.CREATE_BY = null;  
        
        if (!this._hasValue(this.modelMaster01.TCO_COMPANY_PK))
        {
          this.modelMaster01.TCO_COMPANY_PK = this.lstCompany[0].PK ;
        }
        if (!this._hasValue(this.modelMaster01.TCO_BUSPLACE_PK))
        {
          this.modelMaster01.TCO_BUSPLACE_PK = this.DF_TCO_BUSPLACE_PK;
        }
       
        if (this.$refs.grdDetail1) {
          this.$refs.grdDetail2.Clear();
          this.$refs.grdDetail1.Clear();
          this.$refs.grdImport.Clear();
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
        selpro: "CW_SEL_CS95050_POP01_1_NOCACHE",
        updpro: "CW_UPD_CS95050_POP01_1",
        para: [this.modelMaster01.PK],
        elname: [ "_rowstatus", "PK", "TCO_COMPANY_PK", "TCO_BUSPLACE_PK", "SLIP_NO", "SLIP_DATE", "DELI_STATUS", "SLIP_STATUS", "DESCRIPTION", "TLG_WMS_VENDOR_PK" ],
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
          this.$refs.grdDetail2.loadData();
          this.$refs.grdDetail1.loadData();
          this.$refs.grdImport.loadData();
          //this.$refs.grdDetail2.loadData();
        } else if (type === "update") {
          //update parent pk  all row
          this.isRefresh = 1;
          let newPK = this.modelMaster01.PK;
          this.$refs.grdDetail1.setValueColumnIfNull("TLG_WMS_TD_REQ_M_PK",newPK);          
          this.$refs.grdDetail1.saveData();
        } else if (type === "delete") {
          this.isRefresh = 1;

          this.masterAddNew();
          //update status   all row
          //this.$refs.grdStorage.saveData()
          // this.modelMaster01.PK = "";
          // this.$refs.grdDetail2.Clear();
          // this.$refs.grdDetail1.Clear();
          // this.$refs.grdImport.Clear();
          
        }
      }
    },

    masterAddNew() {
      this.hideMasterLayoutDetail();
    },

    masterSave01() {
      this.onControl01("update");
    },

    async onProcess01(p_action) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS95050_01_CONFIRM",
        para: [p_action, this.modelMaster01.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success", "success", "", 5000);
        this.isRefresh = 1;
        this.onControl01();
      }
    },


    onMasterDelete() {
      this.onControl01("delete");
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
            this.$refs.refPreImpDO.dataGrid1 = [];
            this.$refs.refPreImpDO.dataGrid2 = [];
            this.$refs.refPreImpDO.modelSearch.P_TCO_COMPANY_PK = this.modelMaster01.TCO_COMPANY_PK;
            this.$refs.refPreImpDO.modelSearch.P_TCO_BUSPLACE_PK = this.modelMaster01.TCO_BUSPLACE_PK;
            this.$refs.refPreImpDO.dataList.lstOutStatus = this.lstOutStatus;
            // this.$refs.refPreImpDO.modelSearch.P_CONSIGNOR = this.modelMaster01.DO_CONSIGNOR_NM;
            //this.$refs.refPreImpDO.modelSearch.P_STORAGE_TYPE = this.POP_DATA.STORAGE_TYPE;
            this.$refs.refPreImpDO.POP_DATA.PK = this.modelMaster01.PK;
            this.$refs.refPreImpDO.dialogIsShow = true;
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
            
            case "detailRowDelete01":
              this.$refs.grdDetail1.deleteRows();
              //this.$refs.grdDetail1.saveData();          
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
