<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-dialog id="truck_delivery_entry" max-width="1600" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('delivery_schedule_entry') }}
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-card-text class="pa-0">
        <v-container>
          <v-card class="pa-2 pt-0" v-show="true">
            <v-row class="pt-0" align="center" justify="space-between">
              <v-col md="4" class="pt-3">
                <BaseSelect :label="$t('company')" v-model="modelMaster01.TCO_COMPANY_PK" :lstData="lstCompany" item-text="TEXT" item-value="PK" disableSearch />
              </v-col>
              <v-col md="2" class="pt-3">
                <BaseSelect :label="$t('biz_center')" v-model="modelMaster01.TCO_BUSPLACE_PK" :lstData="lstBiz2" item-text="TEXT" item-value="PK" disableSearch />
              </v-col>
              <v-col md="1" class="pt-3" align="center">
								<b style="color:red; ">{{ this.modelMaster01.STATUS_STR }} </b>
              </v-col>
              <v-col md="5" class="pt-3" align="right" justify="space-between">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="add_new" :btn_text="$t('new')" @onclick="onClickButton('masterAddNew01')" />
                  <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('masterSave01')" :disabled="(modelMaster01.SLIP_STATUS == '3')" />
                  <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButton('masterDelete01')" :disabled="(modelMaster01.SLIP_STATUS == '3')" />
                  <BaseButton icon_type="confirm" :btn_text="$t('confirm')" @onclick="onClickButton('masterComfirm01')" :disabled="(modelMaster01.SLIP_STATUS == '3')" />
                  <BaseButton icon_type="cancel" :btn_text="$t('cancel')" @onclick="onClickButton('masterCancel01')" :disabled="!(modelMaster01.SLIP_STATUS == '3')" />
                </v-row>
              </v-col>
            </v-row>
            <v-row class="pt-0">
              <v-col md="2" class="pt-0">
                <v-text-field dense :readonly="true" hide-details :label="$t('consignor')" v-model="modelMaster01.CONSIGNOR_NM">
                  <template v-slot:append>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="onClick01('add_consignor')">mdi-window-restore</v-icon>
                      </template>
                    </v-tooltip>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="onClick01('remove_consignor')">mdi-eraser</v-icon>
                      </template>
                    </v-tooltip>
                  </template>
                </v-text-field>
              </v-col>
              <v-col md="2" class="pt-0">
								<v-text-field dense :readonly="true" hide-details :label="$t('store_cd')" v-model="modelMaster01.STORE_NM">
                  <template v-slot:append>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="onClick01('add_store_cd')">mdi-window-restore</v-icon>
                      </template>
                    </v-tooltip>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="onClick01('remove_store_cd')">mdi-eraser</v-icon>
                      </template>
                    </v-tooltip>
                  </template>
                </v-text-field>
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelMaster01.SLIP_NO" :label="$t('slip_no')" readonly />
              </v-col>
              <v-col md="2" class="pt-0">
								<BaseDatePicker v-model="modelMaster01.SLIP_DATE" :label="$t('slip_date')" default />
              </v-col>
							
              <v-col md="1" class="pt-0">
								<BaseSelect :label="$t('sch_seq')" v-model="modelMaster01.SCH_SEQ" :lstData="lstSchSeq" item-text="NAME" item-value="CODE" disableSearch />
              </v-col>
							<v-col md="1" class="pt-0">
								<BaseInput v-model="modelMaster01.CTR_CD" :label="$t('ctr_cd')" readonly />
							</v-col>
							<v-col md="1" class="pt-0">
								<BaseDatePicker v-model="modelMaster01.SCH_DY" :label="$t('sch_dy')" default />
              </v-col>
							<v-col md="1" class="pt-0">
								<BaseInput v-model="modelMaster01.SCH_TM" :label="$t('sch_tm')"  />
							</v-col>
            </v-row>
            <v-row class="pt-0">
							<v-col md="2" class="pt-0">
								<BaseInput v-model="modelMaster01.ORD_NO_STR_CD" :label="$t('ord_no_str_no')" readonly />
							</v-col>
						  <v-col md="2" class="pt-0">
								<BaseInput v-model="modelMaster01.ORD_SLIP_NO" :label="$t('ord_slip_no')" readonly />
							</v-col>
							<v-col md="2" class="pt-0">
							</v-col>
							<v-col md="6" class="pt-0" align="right" justify="space-between">
								<v-row justify="end" class="mr-1">
									<BaseButton icon_type="find" :btn_text="$t('get_request')" @onclick="onClickButton('detailRowAddNewReq')" :disabled="!(modelMaster01.SLIP_STATUS != '3' && _hasValue(modelMaster01.PK))" />
									<BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('detailRowSave01')" :disabled="!(modelMaster01.SLIP_STATUS != '3' && _hasValue(modelMaster01.PK))" />
									<BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButton('detailRowDelete01')" :disabled="!(modelMaster01.SLIP_STATUS != '3' && _hasValue(modelMaster01.PK))" />
								</v-row>
							</v-col>
						</v-row>
						<v-row class="px-0 py-0">
							<v-col md="12" class="pt-0">
								<DataGridView ref="grdDetail1" :header="header1" :filter_paras="filterPara1" sel_procedure="CW_SEL_CS95060_10_2_NOCACHE" upd_procedure="CW_UPD_CS95060_10_2" :update_paras="['PK', 'TLG_WMS_GMD_DSCH_M_PK', 'TLG_WMS_TD_REQ_D_PK', 'TLG_IT_ITEM_PK', 'GMD_INF_DSCHD_PK', 'ORD_SLIP_NO', 'SCH_SEQ', 'REG_VSEQ', 'PROD_CD', 'ORD_QTY', 'ASN_QTY', 'SCH_QTY', 'ORD_IPSU', 'ORD_UNIT_NM',]" :max_height="limitHeight"  select_mode="MultipleHideBox" />
							</v-col>
						</v-row>

          </v-card>
        </v-container>
      </v-card-text>
    </v-card>
  </v-dialog>
  <AlertDialog ref="alertDialog" />
  <confirm-dialog ref="confirmDialogAll" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <partner-dialog ref="refConsignorDialog" @callBackData="callBackData1" />
  <PopGetReqDialog ref="refPopGetReqDialog" @callBackData="callBackReqDialog" />

	<DynamicDialog ref="refDynamicDialog" :companyPK="user.TCO_COMPANY_PK" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" :listLabel="listLabel" :listData="listData" @returnData="receiveData01" :dialogKey="dialogKey" :multiSelectMode="multiSelectMode"></DynamicDialog>

</v-container>
</template>

<script>
import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import PartnerDialog from '@/components/dialog/CWPartnerDialog';
import PopGetReqDialog from '@/pages/CS/95/CS95060_POP02';
import DynamicDialog from '@/components/dialog/DynamicDialog';

export default {
  layout: "default",
  middleware: "user",

  components: {
    AlertDialog,
    ConfirmDialog,
    PartnerDialog,
    DynamicDialog,
    PopGetReqDialog
  },

  data: () => ({
		lstSchSeq:[],
    multiSelectMode: false,
    dialogKey: 0,
    listData: [],
    listLabel: "",
    moreParas: null,
    autoSearch: false,
    procedure: "",
    codeLabel: "",
    nameLabel: "",
    dialogTitle: "",
    dynamicHeader: [],
		TLG_WMS_TD_DELIVERY_D_PK: null,
		TLG_WMS_TD_STORE_PK: null,
    header1: [],
    isRefresh: 0,
    dialogIsShow: false,
    lstCompany: [],
		
    lstBiz2: [],
    modelMaster01: {
      _rowstatus: "i",
      PK: null,
      TCO_COMPANY_PK: null,
      TCO_BUSPLACE_PK: null,
      SLIP_STATUS: '1',
      STATUS_STR: '',
      TCO_BUSPARTNER_PK: null,
			CONSIGNOR_NM:"",
      TLG_WMS_TD_STORE_PK: null,
      STORE_NM: null,
      SLIP_NO: null,
      SLIP_DATE: null,
      ORD_SLIP_NO: null,
      SCH_SEQ: null,
      CTR_CD: null,
      SRT_CD: null,
      SCH_DY: null,
      SCH_TM: '0000',
			ORD_NO_STR_CD: "",
    },
    objClick: "",

    f_num1: 0,
    f_num2: 0,
    f_num3: 0,
    f_num4: 0,
    f_num5: 0,
    f_num6: 0,
  }),
  created() {
    this.f_num1 = this.cwCommonParam.CW_F_NUM1;
    this.f_num2 = this.cwCommonParam.CW_F_NUM2;
    this.f_num3 = this.cwCommonParam.CW_F_NUM3;
    this.f_num4 = this.cwCommonParam.CW_F_NUM4;
    this.f_num5 = this.cwCommonParam.CW_F_NUM5;
    this.f_num6 = this.cwCommonParam.CW_F_NUM6;

		this.getListCode()
  },

  computed: {
    filterPara1() {
      return [this.modelMaster01.PK]
    },
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight * 0.65;
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      }
    }

  },

  mounted() {

  },

  watch: {
    "modelMaster01.TCO_COMPANY_PK"(val) {
      this.loadBizCenterMaster();
    },
    dialogIsShow(val) {
      if (val) {
        this.isRefresh = 0;
        if (!this._hasValue(this.modelMaster01.PK)) {
					this.loadBizCenterMaster()
        } else {
          this.$nextTick(() => {
            this.onControl01();
          });
        }
      } else {
        this.modelMaster01.PK = null;
        this.$emit("callBackData", this.isRefresh);
      }
    },

  },

  methods: {
		async getListCode(){
      let lstCommoncode = await this._getCommonCode2(['CS96017'], this.user.TCO_COMPANY_PK);
      this.lstSchSeq = lstCommoncode[0];
    	this.initHeader()
		},
		async receiveData01(data, key){
			switch (key) {
				case 1:
					if(data){
						if(data.length>0){
							this.modelMaster01.TLG_WMS_TD_STORE_PK = data[0].PK
							this.modelMaster01.STORE_NM = data[0].STORE_ID +" - "+ data[0].STORE_NAME
						}
					}	
					break;
			
				default:
					break;
			}
		},
    initHeader() {
			// PK, TLG_WMS_GMD_DSCH_M_PK, TLG_IT_ITEM_PK, GMD_INF_DSCHD_PK, ORD_SLIP_NO, SCH_SEQ, REG_VSEQ, PROD_CD, ORD_QTY, ASN_QTY, SCH_QTY, ORD_IPSU, ORD_UNIT_NM, FLD_SP, EXEC_KEY, DEL_IF, CRT_BY, CRT_DT, MOD_BY, MOD_DT, TLG_WMS_TD_REQ_D_PK
      this.header1 = [
        { dataField: 'PK', caption: this.$t('pk'), visible: false, allowEditing: false,},
        { dataField: 'TLG_WMS_GMD_DSCH_M_PK', caption: this.$t('TLG_WMS_GMD_DSCH_M_PK'), visible: false, allowEditing: false,},
        { dataField: 'TLG_WMS_TD_REQ_D_PK', caption: this.$t('TLG_WMS_TD_REQ_D_PK'), visible: false, allowEditing: false,},
        { dataField: 'TLG_IT_ITEM_PK', caption: this.$t('TLG_IT_ITEM_PK'), visible: false, allowEditing: false,},
        { dataField: 'GMD_INF_DSCHD_PK', caption: this.$t('GMD_INF_DSCHD_PK'), visible: false, allowEditing: false,},
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, },
        { dataField: 'ORD_SLIP_NO', caption: this.$t('ord_slip_no'), allowEditing: false, },
        { dataField: 'SCH_SEQ', caption: this.$t('sch_seq'), allowEditing: false, },
        { dataField: 'REG_VSEQ', caption: this.$t('reg_vseq'), allowEditing: false, },
        { dataField: 'PROD_CD', caption: this.$t('prod_cd'), allowEditing: false, },
        { dataField: 'ORD_QTY', caption: this.$t('ord_qty'), allowEditing: false, formatFloat: this.f_num2, summaryType: 'sum'},
        { dataField: 'ASN_QTY', caption: this.$t('asn_qty'), allowEditing: false, formatFloat: this.f_num2, summaryType: 'sum'},
        { dataField: 'SCH_QTY', caption: this.$t('sch_qty'), allowEditing: true, formatFloat: this.f_num2, summaryType: 'sum'},
        { dataField: 'ORD_IPSU', caption: this.$t('ord_ipsu'), allowEditing: false, },
        { dataField: 'FLD_SP', caption: this.$t('fld_sp'), allowEditing: false, visible: false,},
        { dataField: 'EXEC_KEY', caption: this.$t('exec_key'), allowEditing: false, visible: false,},
        { dataField: 'CRT_BY', caption: this.$t('crt_by'), allowEditing: false, visible: false,},
        { dataField: 'CRT_DT', caption: this.$t('crt_dt'), allowEditing: false, visible: false,},
        { dataField: 'MOD_BY', caption: this.$t('mod_by'), allowEditing: false, visible: false,},
        { dataField: 'MOD_DT', caption: this.$t('mod_dt'), allowEditing: false, visible: false,},
      ]
    },

		onClick01(val){
			switch (val) {
				case 'add_consignor':
					this.$refs.refConsignorDialog.dialogIsShow = true;
					break;
				case 'remove_consignor':
					this.modelMaster01.TCO_BUSPARTNER_PK = "";
					this.modelMaster01.CONSIGNOR_NM = "";
					break;
				case 'add_store_cd':
					if(!this.modelMaster01.TCO_BUSPARTNER_PK || this.modelMaster01.TCO_BUSPARTNER_PK == ""){
						this.showNotification("warning", "please_choose_consignor_to_continue", "", 3000);
						return
					}
					this.dynamicHeader = [
						{ dataField: "STORE_ID", caption: this.$t("store_code"), }, 
						{ dataField: "STORE_NAME", caption: this.$t("store_name"), }, 
						{ dataField: "PK", caption: this.$t("pk"), visible: false}, 
					];
					this.dialogTitle = this.$t("select_store");
					this.codeLabel = this.$t("store_code");
					this.nameLabel = "store_name";
					this.procedure = "CW_SEL_CS95060_10_1";
					this.autoSearch = true;
					this.moreParas = [this.modelMaster01.TCO_BUSPARTNER_PK]
					this.dialogKey = 1
					this.multiSelectMode = true
					this.$refs.refDynamicDialog.dialogIsShow = true;
					break;
				case 'remove_store_cd':
					this.modelMaster01.TCO_BUSPARTNER_PK = "";
					this.modelMaster01.CONSIGNOR_NM = "";
					break;
			
				default:
					break;
			}
		},
    callBackData1(item) {
			this.modelMaster01.TCO_BUSPARTNER_PK = item.PK;
			this.modelMaster01.CONSIGNOR_NM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
    },

    callBackReqDialog(objData) {
      if (objData) {
        objData.forEach(item => {
					let insertRow = {};
					insertRow.PK = null;
					insertRow.TLG_WMS_GMD_DSCH_M_PK = this.modelMaster01.PK;
					insertRow.TLG_WMS_TD_REQ_D_PK = item.TLG_WMS_TD_REQ_D_PK;
					insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
					insertRow.GMD_INF_DSCHD_PK = null;
					insertRow.ITEM_CODE = item.ITEM_CODE;
					insertRow.ITEM_NAME = item.ITEM_NAME;
					insertRow.ORD_SLIP_NO = item.ORD_SLIP_NO;
					insertRow.SCH_SEQ = null;
					insertRow.REG_VSEQ = null;
					insertRow.PROD_CD = null;
					insertRow.ORD_QTY = item.QTY;
					insertRow.ASN_QTY = item.QTY;
					insertRow.SCH_QTY = item.QTY;
					insertRow.ORD_IPSU = null;
					this.$refs.grdDetail1.addRowStruct(insertRow);
        });
      }
    },

    async loadBizCenterMaster() {
      this.isProcessing = true;
      let param = [this.modelMaster01.TCO_COMPANY_PK];
      const dso = { type: "grid", selpro: "LG_SEL_WMS_BIZ", para: param, };
      this.lstBiz2 = await this._dsoCall(dso, "select", false);
      this.isProcessing = false;
			if(!this.modelMaster01.PK) this.masterAddNew();
    },

    hideMasterLayoutDetail(val) {
      this.modelMaster01._rowstatus = "i";
      this.modelMaster01.PK = null;
			this.modelMaster01.TCO_COMPANY_PK = this.lstCompany[0].PK
      this.modelMaster01.TCO_BUSPLACE_PK = this.lstBiz2[0].PK
      this.modelMaster01.SLIP_STATUS = '1'
      this.modelMaster01.TCO_BUSPARTNER_PK = null
			this.modelMaster01.CONSIGNOR_NM = ""
      this.modelMaster01.TLG_WMS_TD_STORE_PK = null
      this.modelMaster01.STORE_NM = ""
      this.modelMaster01.SLIP_NO = ""
      this.modelMaster01.SLIP_DATE = ""
      this.modelMaster01.ORD_SLIP_NO = ""
      this.modelMaster01.SCH_SEQ = ""
      this.modelMaster01.CTR_CD = ""
      this.modelMaster01.SCH_DY = ""
      this.modelMaster01.SCH_TM = ""
      if (this.$refs.grdDetail1) {
        this.$refs.grdDetail1.Clear();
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
        selpro: "CW_SEL_CS95060_10_1_NOCACHE",
        updpro: "CW_UPD_CS95060_10_1",
        para: [this.modelMaster01.PK],
        elname: [ '_rowstatus', 'PK', 'TCO_COMPANY_PK', 'TCO_BUSPLACE_PK', 'TCO_BUSPARTNER_PK', 'TLG_WMS_TD_STORE_PK', 'GMD_INF_DSCH_PK', 'SLIP_NO', 'SLIP_DATE', 'SLIP_STATUS', 'ORD_SLIP_NO', 'SCH_SEQ', 'CTR_CD', 'STR_CD', 'SCH_DY', 'SCH_TM', ],
        data: this.modelMaster01,
      };
      let row = await this._dsoCall( dso, type == "select" ? "select" : "update", false );
      if (row) {
        this.modelMaster01 = {
          ...row,
        };
        if (type === "select") {
          this.$refs.grdDetail1.loadData();
        } else if (type === "update") {
          this.isRefresh = 1;
          let newPK = this.modelMaster01.PK;
					if(this.$refs.grdDetail1.getDataSource().length>0){
						this.$refs.grdDetail1.setValueColumnIfNull("TLG_WMS_GMD_DSCH_M_PK", newPK);
						this.$refs.grdDetail1.saveData();
					}
        } else if (type === "delete") {
          this.isRefresh = 1;
          this.modelMaster01.PK = null;
          this.$refs.grdDetail1.Clear();
        }
      }
    },

    masterAddNew() {
      this.hideMasterLayoutDetail();
    },

    masterSave01() {
      this.onControl01("update");
    },

    async onProcess01(key) {
			switch (key) {
				case 'CONFIRM':
					this.modelMaster01.SLIP_STATUS = 3
					this.masterSave01()
					break;
				case 'CANCEL':
					this.modelMaster01.SLIP_STATUS = 1
					this.masterSave01()
					break;
				default:
					break;
			}
    },

    onMasterDelete() {
      this.onControl01("delete");
    },

    onClickButton(obj) {
      if (obj != 'btnAgreeCF') {
        this.objClick = obj;
      }
      switch (obj) {
        case "masterAddNew01":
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
        case "detailRowAddNewReq":
					if(!this.modelMaster01.PK){
						this.showNotification("warning",this.$t("please_save_slip_to_add_item!"),3000)
						return
					}
          this.$refs.refPopGetReqDialog.modelMaster01.STORE_PK = this.modelMaster01.TLG_WMS_TD_STORE_PK;
          this.$refs.refPopGetReqDialog.dialogIsShow = true;
          break;
        case "detailRowSave01":
          this.$refs.grdDetail1.saveData();
          break;
        case "detailRowDelete01":
          this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_delete"));
          break;
        case "btnAgreeCF":
          switch (this.objClick) {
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
            case "detailRowDelete01":
              this.$refs.grdDetail1.deleteRows();
              break;
          }
          break;
      }
    },

  },
};
</script>
