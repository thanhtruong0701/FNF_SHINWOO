<template>
<v-container fluid class="px-2" v-resize="onResize">
  <v-row>
    <Col26Layout v-show="isShowLeft" cols="12" sm="12" md="4" lg="4">
      <v-card>
        <v-card-text>
          <v-row>
            <Col36Layout>
              <BaseDatePicker :label="$t('from_date')" v-model="fFROM_DT" start />
            </Col36Layout>
            <Col36Layout>
              <BaseDatePicker :label="$t('to_date')" v-model="fTO_DT" default />
            </Col36Layout>
            <ColFullLayout>
              <BaseSelect item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="lstCompany" v-model="fCompany" @change="onChangeCompany()"> </BaseSelect>
            </ColFullLayout>
            <ColFullLayout>
              <BaseSelect item-value="PK" item-text="WH_NAME" :label="$t('warehouse')" :lstData="lstWareHouse" v-model="fWareHouse" :text_all="$t('all')"> </BaseSelect>
            </ColFullLayout>
            <ColFullLayout>
              <BaseInput v-model="fNoSP" :label="$t('no_sp')" />
            </ColFullLayout>
            <ColFullLayout>
              <BaseInput v-model="fItem" :label="$t('item')" />
            </ColFullLayout>

          </v-row>
          <v-row>
            <Col24Layout>
              <BaseCheckbox :label="$t('supplier_income')" true-value="Y" false-value="N" v-model="fSupplierIncome" />
            </Col24Layout>
            <Col24Layout>
              get_data_from_supplier
            </Col24Layout>
            <Col24Layout>
              <BaseCheckbox :label="$t('user_yn')" true-value="Y" false-value="N" v-model="fUserYN" />
            </Col24Layout>
            <v-spacer />
						<BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearchLeft" />

          </v-row>

        </v-card-text>
        <DataGridView ref="grdSearch" sel_procedure="LG_SEL_5030021_SEARCH" @is_process="isProcessing = $event" @cellClick="OncellClickGridLeft" :per_height="50" :filter_paras="[ fWareHouse, fNoSP, fFROM_DT, fTO_DT, user.THR_ABEMP_PK, fUserYN, fItem, fCompany, user.PK, fSupplierIncome ]" :header="header1" />
      </v-card>
    </Col26Layout>
    <v-col cols="12" sm="12" :md="isShowLeft ? 8 : 12" :lg="isShowLeft ? 8 : 12">
      <v-card>
        <v-card-text>
          <v-row>
            <v-spacer />
            <b style="color:red; ">{{ this.master.STATUS }}</b>
            <v-spacer />
            <BaseButton icon_type="add_new" :btn_text="$t('new')" :disabled="isProcessing" @onclick="onClickButton('btnAddNew')" />
            <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDelete')" />
            <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSaveMaster')" />
            <BaseButton icon_type="submit" :btn_text="$t('submit')" :disabled="((master.STATUS_CODE == '3') || (master.STATUS_CODE == '0') || (isUpdate))" @onclick="onClickButton('btnSubmit')" />
            <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="(master.STATUS_CODE != '3')" @onclick="onClickButton('btnCancel')" />
            <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing" @onclick="onClickButton('btnPrint')" />

          </v-row>
          <v-row>
            <Col14Layout>
              <BaseInput :label="$t('slip_no')" readonly v-model="master.SLIP_NO" />
            </Col14Layout>

            <Col14Layout>
              <BaseInput :label="$t('ref_no')" v-model="master.REF_NO" />
            </Col14Layout>
            <Col14Layout>
              <BaseDatePicker :label="$t('in_date')" v-model="master.IN_DATE" default />
            </Col14Layout>
            <Col14Layout>
              <BaseDatePicker :label="$t('ap_date')" v-model="master.AP_DATE" default />
            </Col14Layout>
            <Col14Layout>
              <BaseInput :label="$t('changer')" readonly v-model="master.CHARGER_NAME" />
            </Col14Layout>
            <Col14Layout>
              <BaseInput :label="$t('supplier')" v-model="master.PARTNER_NAME" readonly>
                <template v-slot:append>
                  <BaseButton icon_type="find" onlyIcon @onclick="onClickLabel('SUPPLIER')" />
                </template>
              </BaseInput>
            </Col14Layout>
            <Col14Layout>
              <BaseInput :label="$t('pl')" v-model="master.PL_NM" readonly>
                <template v-slot:append>
                  <BaseButton icon_type="find" onlyIcon @onclick="onClickLabel('PL')" />
                  <!--TODO -->

                </template>
              </BaseInput>
            </Col14Layout>
            <Col14Layout>
              <BaseInput :label="$t('remark')" v-model="master.DESCRIPTION" />
            </Col14Layout>
            <Col14Layout>
              <BaseSelect item-value="CODE" item-text="NAME" :label="$t('slip_type')" :lstData="lstSlipType" v-model="master.SLIP_TYPE"> </BaseSelect>
            </Col14Layout>
            <Col14Layout>
              <BaseSelect item-value="PK" item-text="WH_NAME" :label="$t('warehouse')" :lstData="lstWareHouse" v-model="master.TLG_IN_WAREHOUSE_PK"> </BaseSelect>
            </Col14Layout>
            <Col14Layout>
              <BaseSelect item-value="CODE" item-text="NAME" :label="$t('ccy')" :lstData="lstExRate" v-model="master.CCY" @change="onChangeCCY()"> </BaseSelect>
            </Col14Layout>
            <Col14Layout>
              <BaseInput :label="$t('ex-rate')" v-model="master.EX_RATE" number @changed="onChangedExRate()" />
            </Col14Layout>
          </v-row>
          <v-row>
            <Col26Layout>
              <BaseInput :label="$t('item_amt')" v-model="master.ITEM_AMT" number />
            </Col26Layout>
            <Col26Layout>
              <BaseInput :label="$t('tax_amt')" v-model="master.TAX_AMT" number />
            </Col26Layout>
            <Col26Layout>
              <BaseInput :label="$t('total_amt')" v-model="master.TOTAL_AMT" number />
            </Col26Layout>
          </v-row>
          <v-row>
            <BaseButton icon_type="left" :btn_text="$t('hide_left_panel')" v-show="isShowLeft" onlyIcon @onclick="isPaneView" />
            <BaseButton icon_type="right" :btn_text="$t('show_left_panel')" v-show="!isShowLeft" onlyIcon @onclick="isPaneView" />
            <BaseButton icon_type="eye_on" :btn_text="$t('show_full_column')" v-show="isShowHideCols" onlyIcon @onclick="isColsView" />
            <BaseButton icon_type="eye_off" :btn_text="$t('hide_some_column')" v-show="!isShowHideCols" onlyIcon @onclick="isColsView" />
            <v-spacer />
            <BaseCheckbox :label="$t('auto_cal')" true-value="Y" false-value="N" v-model="formatNumber.AUTO_CAL" />
            <v-spacer />
            <BaseButton icon_type="new" :btn_text="$t('add_req')" :disabled="isProcessing" @onclick="onClickStockReq()" />
            <BaseButton icon_type="new" :btn_text="$t('add_po')" :disabled="isProcessing" @onclick="onClickAddPo()" />
            <BaseButton icon_type="new" :btn_text="$t('add_freeitem')" :disabled="isProcessing" @onclick="onClickFreeItem()" />
            <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onDeleteRowDetail()" />

          </v-row>
        </v-card-text>

        <DataGridView ref="grdDetail" sel_procedure="lg_sel_5030021_2" upd_procedure="lg_upd_5030021_2" :auto_load="false" :per_height="60" @row-updated="onCheckUpdated" @cellDblClick="onCellDbClick" :filter_paras="[master.PK]" :update_paras="[ 'PK', 'SEQ', 'REF_NO', 'REQ_ITEM_PK', 'REQ_ITEM_CODE', 'REQ_ITEM_NAME', 'INCOME_ITEM_PK', 'IN_ITEM_CODE', 'IN_ITEM_NAME', 'REQ_QTY', 'REQ_UOM', 'IN_QTY', 'IN_UOM', 'REF_QTY', 'REF_UOM', 'UNIT_PRICE', 'ITEM_AMOUNT', 'VAT_RATE', 'VAT_AMOUNT', 'TOTAL_AMOUNT', 'LOT_NO', 'PO_NO', 'LOC_NAME', 'EXPIRE_DATE', 'ITEM_BC', 'ACCOUNT_NAME', 'TAC_ABACCTCODE_PK', 'PL_NM', 'TAC_ABPL_PK', 'BUDGET_NM', 'TAC_ABBUDGET_PK', 'DESCRIPTION', 'TLG_ST_INCOME_M_PK', 'TLG_PO_PO_D_PK', 'TLG_ST_INCOME_REQ_D_PK', 'TLG_IN_WHLOC_PK', 'TLG_SA_SALEORDER_M_PK' ]" :header="header2" />
      </v-card>
    </v-col>
  </v-row>
  <AccountDialog ref="accountDialog" @returnAccountInfo="mappingAccount"></AccountDialog>
  <DynamicDialog ref="plmmDialog" :selectedCompany="fCompany" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="plmmCallBack"></DynamicDialog>
  <BudgetDialog ref="refbudget" :selectedCompany="user.TCO_COMPANY_PK" @returnData="mappingBudget"></BudgetDialog>
  <WarehouseLocationDialog ref="refWHLoc" @callBackData="callBackLocation"></WarehouseLocationDialog>
  <FreeItemDialog ref="refFreeItemDialog" @callBackData="callBackFreeItem"></FreeItemDialog>
  <PoDialog ref="refPODialog" @callBackData="callBackPO"></PoDialog>

  <v-dialog eager v-model="reqDialogIsShow" max-width="1500">
    <v-card outlined tile v-resize="onResize">
      <v-card-title class="headline grey lighten-2">{{ $t("stock_in_request") }}
      </v-card-title>
      <stockrequest ref="refStockRequest" :paras="[true, fCompany]" v-if="true" @callBackData="callBackStockReq"> </stockrequest>
    </v-card>
  </v-dialog>
  <ConfirmDialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></ConfirmDialog>
  <PartnerDialog ref="partnerDialog" @callBackData="mappingPartner" />
</v-container>
</template>

<script>
import Col14Layout from "@/components/control/Col14Layout";
import Col16Layout from "@/components/control/Col16Layout";
import Col24Layout from "@/components/control/Col24Layout";
import Col26Layout from "@/components/control/Col26Layout";
import Col36Layout from "@/components/control/Col36Layout";
import Col46Layout from "@/components/control/Col46Layout";
import Col56Layout from "@/components/control/Col56Layout";
import ColFullLayout from "@/components/control/ColFullLayout";
import AccountDialog from "@/components/dialog/AccountDialog";
import DynamicDialog from "@/components/dialog/DynamicDialog";
import BudgetDialog from "@/components/dialog/BudgetDialog";
import WarehouseLocationDialog from "@/components/dialog/WarehouseLocationDialog";
import FreeItemDialog from "@/components/dialog/FreeItemDialogV3";
import PoDialog from '@/components/part/50/30/5030021_PO1';
import stockrequest from "@/pages/50/30/5030010";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import PartnerDialog from "@/components/dialog/PartnerDialog";

import ExcelJS from "exceljs";

export default {
  layout: "default",
  middleware: "user",

  components: {
    Col14Layout,
    Col24Layout,
    Col16Layout,
    Col26Layout,
    Col36Layout,
    Col46Layout,
    Col56Layout,
    ColFullLayout,
    AccountDialog,
    DynamicDialog,
    BudgetDialog,
    WarehouseLocationDialog,
    FreeItemDialog,
    PoDialog,
    stockrequest,
    ConfirmDialog,
    PartnerDialog,
  },
  data: () => ({

		header1: [],
		header2: [],
    isLoadPage: false,
    isShowLeft: true,
    isShowHideCols: false,
    isLoadingMaster: false,
    reqDialogIsShow: false,

    isUpdate: false,

    fFROM_DT: '',
    fTO_DT: '',
    fCompany: '',
    fWareHouse: '',
    fNoSP: '',
    fItem: '',
    fUserYN: 'Y',
    fSupplierIncome: 'N',

    lstCompany: [],
    lstWareHouse: [],
    lstSlipType: [],
    lstExRate: [],

    master: {
      _rowstatus: '',
      PK: '',
      SLIP_NO: '',
      IN_DATE: '',
      AP_DATE: '',
      INPUT_DATE: '',
      INPUT_HOUR: '',
      CHARGER_PK: '',
      CHARGER_NAME: '',
      TRANSTYPE: '',
      TLG_IN_WAREHOUSE_PK: '',
      TLG_CO_COST_CENTER_PK: '',
      PL_PK: '',
      PL_NM: '',
      TCO_BUSPARTNER_PK: '',
      PARTNER_NAME: '',
      DESCRIPTION: '',
      STATUS: '',
      REF_NO: '',
      ITEM_AMT: '',
      TAX_AMT: '',
      TOTAL_AMT: '',
      CCY: '',
      EX_RATE: '',
      SLIP_TYPE: '',
      TCO_COMPANY_PK: '',
      STATUS_CODE: '0'

    },

    formatNumber: {
      CCY: "",
      F_REQ_QTY: 0,
      F_IN_QTY: 0,
      F_UNIT_PRICE: 0,
      F_ITEM_AMT: 0,
      F_TAX_RATE: 0,
      F_TAX_AMT: 0,
      F_TOTAL_AMT: 0,
      F_REF_QTY: 0,

      M_REQ_QTY: "",
      M_IN_QTY: "",
      M_UNIT_PRICE: "",
      M_ITEM_AMT: "",
      M_TAX_RATE: "",
      M_TAX_AMT: "",
      M_TOTAL_AMT: "",
      M_REF_QTY: "",

      AUTO_CAL: 'Y'
    },

    dynamicHeader: [],
    codeLabel: "",
    nameLabel: "",
    dialogTitle: "",
    procedure: "",
    moreParas: null,
    autoSearch: false,
    action_dlg: "",
    objClick: '',

  }),
  created() {
    /*TODO: */
    this.onBodyInit();
		this.initHeader()
  },
  watch: {
    "master.IN_DATE"(val) {
      this.inDateChange()
    }

  },
  mounted() {

  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },

  },
  methods: {
		initHeader(){
			this.header1 = [
				{ dataField: 'STATUS', caption: this.$t('status'), allowEditing: false, },
				{ dataField: 'SLIP_NO', caption: this.$t('slip_no'), allowEditing: false, },
				{ dataField: 'IN_DATE', caption: this.$t('slip_date'), allowEditing: false, dataType: 'date', format: this.curLang.DATE_FORMAT },
				{ dataField: 'PARTNER_NAME', caption: this.$t('supplier'), allowEditing: false, },
				{ dataField: 'COMPANY_NAME', caption: this.$t('company'), allowEditing: false, }
			]
			this.header2 = [
				{ dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, summaryType: 'count' },
				{ dataField: 'REF_NO', caption: this.$t('ref_no'), allowEditing: true },
				{ dataField: 'REQ_ITEM_CODE', caption: this.$t('req_item_code'), allowEditing: false, visible: this.isShowHideCols },
				{ dataField: 'REQ_ITEM_NAME', caption: this.$t('req_item_name'), allowEditing: false, visible: this.isShowHideCols },
				{ dataField: 'IN_ITEM_CODE', caption: this.$t('in_item_code'), allowEditing: false },
				{ dataField: 'IN_ITEM_NAME', caption: this.$t('in_item_name'), allowEditing: false },
				{ dataField: 'REQ_QTY', caption: this.$t('req_qty'), allowEditing: true, formatFloat: this.formatNumber.F_REQ_QTY, visible: this.isShowHideCols, summaryType: 'sum' },
				{ dataField: 'REQ_UOM', caption: this.$t('uom'), allowEditing: true, visible: this.isShowHideCols },
				{ dataField: 'IN_QTY', caption: this.$t('in_qty'), allowEditing: true, formatFloat: this.formatNumber.F_IN_QTY, summaryType: 'sum' },
				{ dataField: 'IN_UOM', caption: this.$t('uom'), allowEditing: false },
				{ dataField: 'UNIT_PRICE', caption: this.$t('unit_price'), allowEditing: true, formatFloat: this.formatNumber.F_UNIT_PRICE },
				{ dataField: 'ITEM_AMOUNT', caption: this.$t('item_amt'), allowEditing: true, formatFloat: this.formatNumber.F_ITEM_AMT },
				{ dataField: 'VAT_RATE', caption: this.$t('vat_rate'), allowEditing: true, formatFloat: 0 },
				{ dataField: 'VAT_AMOUNT', caption: this.$t('vat_amt'), allowEditing: false, formatFloat: this.formatNumber.F_TAX_AMT },
				{ dataField: 'TOTAL_AMOUNT', caption: this.$t('total_amt'), allowEditing: false, formatFloat: this.formatNumber.TOTAL_AMT },
				{ dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: true },
				{ dataField: 'PO_NO', caption: this.$t('po_no'), allowEditing: false },
				{ dataField: 'LOC_NAME', caption: this.$t('loc_name'), allowEditing: false },
				{ dataField: 'ITEM_BC', caption: this.$t('item_bc'), allowEditing: false, formatFloat: 0, visible: this.isShowHideCols },
				{ dataField: 'ACCOUNT_NAME', caption: this.$t('account_name'), allowEditing: false },
				{ dataField: 'PL_NM', caption: this.$t('cost_center'), allowEditing: false },
				{ dataField: 'BUDGET_NM', caption: this.$t('budget'), allowEditing: false },
				{ dataField: 'DESCRIPTION', caption: this.$t('remark'), allowEditing: true }
			]
		},
    async onBodyInit() {
      this.lstCompany = await this._getCompanyByUser2(this.user.PK);

      let lstCommoncode = await this._getCommonCode2(
        ["LGIN0204", "LGCM0100"],
        this.user.TCO_COMPANY_PK
      );

      try {
        this.lstSlipType = lstCommoncode[0];
        this.lstExRate = lstCommoncode[1];

        if (this.lstSlipType) {
          this.lstSlipType = this.lstSlipType.filter(lgCode => lgCode.VAL1 === 'I10')
        }
      } catch (error) {
        console.log("Can't get commoncode ")
      }

      this.isLoadPage = true
    },

    async onChangeCompany() {
      this.isProcessing = true;
      let param = ["", this.user.PK, "FROM_WH", "", this.fCompany, "", 'Y'];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_COMPANY_WH_V4",
        para: param,
      };
      this.lstWareHouse = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;

    },

    onSearchLeft() {
      if (!this.isLoadPage) return
      this.$refs.grdSearch.loadData()

    },

    OncellClickGridLeft(cellVal) {
      if (!this.isLoadPage) return
      this.master.PK = cellVal.data.PK
      this.controlMaster('select')
    },

    async controlMaster(p_action) {
      if (!this.isLoadPage) return
      this.isLoadingMaster = true
      this.master._rowstatus = p_action.toString().toUpperCase();
      const dso = {
        type: "control",
        selpro: "LG_SEL_5030021_1",
        updpro: "LG_UPD_5030021_1",
        para: [this.master.PK],
        elname: [
          "_rowstatus",
          "PK",
          "SLIP_NO",
          "IN_DATE",
          "AP_DATE",
          "INPUT_DATE",
          "INPUT_HOUR",
          "CHARGER_PK",
          "CHARGER_NAME",
          "TRANSTYPE ",
          "TLG_IN_WAREHOUSE_PK",
          "TLG_CO_COST_CENTER_PK",
          "PL_PK",
          "PL_NM",
          "TCO_BUSPARTNER_PK",
          "PARTNER_NAME",
          "DESCRIPTION",
          "STATUS",
          "REF_NO",
          "ITEM_AMT",
          "TAX_AMT",
          "TOTAL_AMT",
          "CCY",
          "EX_RATE",
          "SLIP_TYPE",
          "TCO_COMPANY_PK"
        ],
        data: this.master,
      };
      let rows = await this._dsoCall(dso, p_action, false);
      if (rows) {

        if (p_action == "delete") {
          // this.onAddNew_Master();
          // let index_grid_left = this.$refs.grdSearch.getDataSource().map(function (e) {return e.PK;}).indexOf(v_masterPK);
          // if (index_grid_left > -1) {
          //   this.$refs.grdSearch.getDataSource().splice(index_grid_left, 1);
          // }
          this.onAddNew_Master()
        } else {

          this.master = {
            ...rows
          };
          if (p_action == 'update' || p_action == 'insert') {
            for (let i = 0; i < this.$refs.grdDetail.getDataSource().length; i++) {
              this.$refs.grdDetail.getDataSource()[i].TLG_ST_INCOME_M_PK = this.master.PK;
            }
            this.$refs.grdDetail.saveData();
          } else if (p_action == "select") {

            // let idx =this.dataList.lstWareHouse.findIndex( x => x.PK === this.modelMaster.TAC_ABBUDGET_PK);
            // if(idx >=0) {
            //   this.selectedBudget = this.dataList.lstWareHouse[idx].MODEL;
            // }
            // //this.$refs.grdDetail.loadData();
            // this.onSearchGridDetail();
            this.onChangeCCY(p_action)

          }

        }

      }
      this.$nextTick(() => {
        this.isLoadingMaster = false
        this.isUpdate = false
      })

    },

    onChangeCCY(p_action = '') {
      if (!this.isLoadPage) return
      if (p_action) {
        // console.log("load data and render");   
        this.loadFormat(p_action)
      } else {

        if (this.isLoadingMaster) {
          console.log("cancel event and waiting a other event with action");
        } else {

          this.loadFormat()
          this.loadExRate()
        }
      }
    },
    inDateChange() {
      if (!this.isLoadPage) return
      if (!this.isLoadingMaster) {
        this.calculateAPDate()
        this.loadExRate()
      } else {

      }
      this.isUpdate = true;
    },

    calculateAPDate() {
      var numDay = Number(this.master.IN_DATE.substring(6, 8));
      if (numDay >= 15) {
        this.master.AP_DATE = this.getNextMonday(this.master.IN_DATE);
      } else {
        this.master.AP_DATE = this.master.IN_DATE;
      }

    },
    getNextMonday(date) {
      var yyyy = date.substring(0, 4);
      var mm = date.substring(4, 6);
      var tmp, tmp_dd, dd;
      var flag = 0;
      var l_return;

      if (mm == '12') {
        yyyy = Number(yyyy) + 1;
        mm = '01';
      } else {
        mm = Number(mm) + 1;
        if (mm < 10) {
          mm = "0" + mm;
        }

      }

      tmp_dd = 0;
      while (flag == 0) {
        tmp_dd += 1;
        if (tmp_dd < 10) {
          dd = "0" + tmp_dd;
        } else {
          dd = tmp_dd;
        }
        tmp = yyyy + "/" + mm + "/" + dd;
        var d = new Date(tmp);
        var dayOfWeek = d.getDay();
        if (dayOfWeek == 1) {
          flag = 1;

        }
      }
      l_return = tmp.substr(0, 4) + "" + tmp.substr(5, 2) + "" + tmp.substr(8, 2);
      // alert(l_return);
      return l_return;
    },

    async loadExRate() {
      const dso = {
        type: 'control',
        selpro: 'lg_sel_get_ext_rate',
        para: [this.master.IN_DATE, this.master.CCY, 'BUY'],
      }
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        this.master.EX_RATE = row.EXRATE
      }

    },

    async onChangedExRate(p_action = '') {
      if (!this.isLoadPage) return
      if (this.isLoadingMaster) {
        console.log("cancel event and waiting a other event with action 2");
      } else {

        console.log("onChangedExRate");
        this.isUpdate = true;

      }
    },

    async loadFormat(p_action = '') {

      const dso = {
        type: 'control',
        selpro: 'LG_SEL_5030021_FORMAT_01',
        para: [this.master.CCY],
      }
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        this.formatNumber.F_REQ_QTY = row.F_REQ_QTY;
        this.formatNumber.F_IN_QTY = row.F_IN_QTY;
        this.formatNumber.F_UNIT_PRICE = row.F_UNIT_PRICE;
        this.formatNumber.F_ITEM_AMT = row.F_ITEM_AMT;
        this.formatNumber.F_TAX_RATE = row.F_TAX_RATE;
        this.formatNumber.F_TAX_AMT = row.F_TAX_AMT;
        this.formatNumber.F_TOTAL_AMT = row.F_TOTAL_AMT;
        this.formatNumber.F_REF_QTY = row.F_REF_QTY;

        this.formatNumber.M_REQ_QTY = row.M_REQ_QTY;
        this.formatNumber.M_IN_QTY = row.M_IN_QTY;
        this.formatNumber.M_UNIT_PRICE = row.M_UNIT_PRICE;
        this.formatNumber.M_ITEM_AMT = row.M_ITEM_AMT;
        this.formatNumber.M_TAX_RATE = row.M_TAX_RATE;
        this.formatNumber.M_TAX_AMT = row.M_TAX_AMT;
        this.formatNumber.M_TOTAL_AMT = row.M_TOTAL_AMT;
        this.formatNumber.M_REF_QTY = row.M_REF_QTY;
        this.formatNumber.AUTO_CAL = row.AUTO_CAL;
        this.formatNumber.CCY = row.CCY;

      }

      if (p_action) {
        this.$refs.grdDetail.loadData();
      } else {

        this.$refs.grdDetail.reRender();
      }
    },

    onCellDbClick(_event) {
      console.log(_event.column.dataField)
      switch (_event.column.dataField) {
        case "ACCOUNT_NAME":

          this.$refs.accountDialog.dialogIsShow = true;
          break;
        case "PL_NM":

          this.header = [
						{ dataField: "PL_CD", caption: this.$t("pl_code"), width: 200 },
						{ dataField: "PL_NM", caption: this.$t("pl_nm") },
						{ dataField: "PLC_CD", caption: this.$t("plc_cd"), width: 200 },
						{ dataField: "PLC_NM", caption: this.$t("plc_nm") }
					];
          this.dialogTitle = this.$t("pl_center");
          this.codeLabel = this.$t("pl_code");
          this.nameLabel = this.$t("pl_name");
          this.dynamicHeader = this.header;
          this.procedure = "AC_SEL_PL_COMM_POPUP";
          this.moreParas = ["PL"];
          this.autoSearch = true;
          this.$refs.plmmDialog.dialogIsShow = true;
          break;
        case "BUDGET_NM":

          this.$refs.refbudget.dialogIsShow = true;
          break;
        case 'LOC_NAME':
          this.$refs.refWHLoc.dialogIsShow = true;
          this.$refs.refWHLoc.gw_WarehousePK.value = this.master.TLG_IN_WAREHOUSE_PK;

          break;
          // case "ITEM_NAME":
          //   break;
      }
    },

    mappingAccount(item) {
      if (item) {
        this.$refs.grdDetail.setCellSelected("TAC_ABACCTCODE_PK", item.PK);
        this.$refs.grdDetail.setCellSelected("ACCOUNT_NAME", item.AC_NM);
      }
    },

    plmmCallBack(item) {
      if (item) {
        if (this.objClick == "MASTER") {
          this.master.TLG_CO_COST_CENTER_PK = item.PL_PK;
          this.master.PL_NM = item.PL_CD + ' - ' + item.PL_NM;
          this.objClick = ""
        } else {

          this.$refs.grdDetail.setCellSelected("TAC_ABPL_PK", item.PL_PK);
          this.$refs.grdDetail.setCellSelected("PL_NM", item.PL_NM);
        }
      }
    },

    mappingBudget(item) {
      if (item) {
        this.$refs.grdDetail.setCellSelected("TAC_ABBUDGET_PK", item.PK);
        this.$refs.grdDetail.setCellSelected("BUDGET_NM", item.NAME);
      }
    },

    callBackLocation(item) {
      if (item) {
        this.$refs.grdDetail.setCellSelected("TLG_IN_WHLOC_PK", item.TLG_IN_WHLOC_PK);
        this.$refs.grdDetail.setCellSelected("LOC_NAME", item.LOC_NAME);
      }
    },

    onCheckUpdated(e, colName) {
      this.isUpdate = true;
      this.InputProcess(e.data, colName);
    },

    InputProcess(item, col) {
      var dPOAmount = 0,
        dVATAmount = 0,
        dOthersExp = 0,
        dTotalAmount = 0;
      if (this.formatNumber.AUTO_CAL == 'Y') {
        if (col == "IN_QTY" || col == "UNIT_PRICE") {
          dPOAmount = Number(item.IN_QTY) * Number(item.UNIT_PRICE);
          dVATAmount = dPOAmount * Number(item.VAT_RATE) / 100;
          dTotalAmount = dPOAmount + dVATAmount;

          item.ITEM_AMOUNT = dPOAmount;
          item.VAT_AMOUNT = dVATAmount;
          item.TOTAL_AMOUNT = dTotalAmount;
        } else if (col == "ITEM_AMOUNT" || col == "VAT_RATE") {
          dPOAmount = Number(item.ITEM_AMOUNT);
          dVATAmount = dPOAmount * Number(item.VAT_RATE) / 100;
          dTotalAmount = dPOAmount + dVATAmount;

          item.VAT_AMOUNT = dVATAmount;
          item.TOTAL_AMOUNT = dTotalAmount;
        } else if (col == "VAT_AMOUNT") {
          dTotalAmount = Number(item.ITEM_AMOUNT) + Number(item.VAT_AMOUNT);
          item.TOTAL_AMOUNT = dTotalAmount;
        }

        this.TotalAmount();
      } else {

      }
    },

    InputProcess2(item) {
      var dPOAmount = 0,
        dVATAmount = 0,
        dTotalAmount = 0;
      if (this.formatNumber.AUTO_CAL == 'Y') {
        dPOAmount = Number(item.IN_QTY) * Number(item.UNIT_PRICE);
        dVATAmount = dPOAmount * Number(item.VAT_RATE) / 100;
        dTotalAmount = dPOAmount + dVATAmount;

        item.ITEM_AMOUNT = dPOAmount;
        item.VAT_AMOUNT = dVATAmount;
        item.TOTAL_AMOUNT = dTotalAmount;
        // this.TotalAmount();                         
      }
    },

    TotalAmount() {
      var sumPOAmount = 0,
        sumVATAmount = 0,
        sumTotalAmount = 0;
      this.dataGrid2 = this.$refs.grdDetail.getDataSource();
      for (var i = 0; i < this.dataGrid2.length; i++) {
        sumPOAmount = sumPOAmount + Number(this.dataGrid2[i].ITEM_AMOUNT);
        sumVATAmount = sumVATAmount + Number(this.dataGrid2[i].VAT_AMOUNT);
        sumTotalAmount = sumTotalAmount + Number(this.dataGrid2[i].TOTAL_AMOUNT);
      }

      this.master.ITEM_AMT = sumPOAmount;
      this.master.TAX_AMT = sumVATAmount;
      this.master.TOTAL_AMT = sumTotalAmount;
    },

    onDeleteRowDetail() {
      this.$refs.grdDetail.deleteRows()
    },

    onClickFreeItem() {
      this.$refs.refFreeItemDialog.dialogIsShow = true;
      this.$refs.refFreeItemDialog.dataGrid1 = [];
      this.$refs.refFreeItemDialog.dataGrid2 = [];
    },

    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach((item) => {
          let insertRow = {};

          insertRow.PK = this._uniqueID();
          insertRow.SEQ = this.$refs.grdDetail.getDataSource().length + 1;
          insertRow.IN_ITEM_CODE = item.ITEM_CODE;
          insertRow.IN_ITEM_NAME = item.ITEM_NAME;
          insertRow.IN_UOM = item.UOM;
          insertRow.UNIT_PRICE = item.SALE_PRICE;

          insertRow.REQ_QTY = 0;
          insertRow.IN_QTY = 0;
          insertRow.ITEM_AMOUNT = 0;
          insertRow.VAT_RATE = 0;
          insertRow.VAT_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;

          insertRow.INCOME_ITEM_PK = item.TLG_IT_ITEM_PK;

          insertRow.TLG_ST_INCOME_M_PK = this.master.PK;
          insertRow._rowstatus = "i";
          this.$refs.grdDetail.addRowStruct(insertRow);

        });
      }
    },

    onClickAddPo() {
      this.$refs.refPODialog.dialogIsShow = true;
      this.$refs.refPODialog.dataGrid1 = [];
      this.$refs.refPODialog.dataGrid2 = [];
    },

    callBackPO(objData) {
      if (objData) {
        objData.forEach(item => {

          //  console.log(item );
          let insertRow = {};
          insertRow.PK = this._uniqueID();;
          insertRow.SEQ = (this.$refs.grdDetail.getDataSource().length + 1);
          if (this._hasValue(item.REF_NO)) {
            insertRow.REF_NO = item.REF_NO;
          } else {
            insertRow.REF_NO = item.PO_NO;
          }

          insertRow.TLG_PO_PO_D_PK = item.TLG_PO_PO_D_PK;
          insertRow.REQ_ITEM_PK = item.PO_ITEM_PK;
          insertRow.INCOME_ITEM_PK = item.PO_ITEM_PK;
          insertRow.IN_ITEM_CODE = item.ITEM_CODE;
          insertRow.IN_ITEM_NAME = item.ITEM_NAME;
          insertRow.REQ_QTY = item.BAL_QTY;
          insertRow.REQ_UOM = item.PO_UOM;
          insertRow.IN_QTY = item.BAL_QTY;
          insertRow.IN_UOM = item.PO_UOM;
          insertRow.UNIT_PRICE = item.UNIT_PRICE;

          insertRow.ITEM_AMOUNT = 0;
          insertRow.VAT_RATE = 0;
          insertRow.VAT_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;

          insertRow.ACCOUNT_NAME = item.AC_NM;
          insertRow.TAC_ABACCTCODE_PK = item.TAC_ABACCTCODE_PK;
          insertRow.PL_NM = item.PL_NM;
          insertRow.TAC_ABPL_PK = item.TAC_ABPL_PK;
          insertRow.BUDGET_NM = item.BUDGET_NM;
          insertRow.TAC_ABBUDGET_PK = item.TAC_ABBUDGET_PK;
          insertRow.TLG_ST_INCOME_M_PK = this.master.PK;

          insertRow._rowstatus = "i";

          if (this._hasValue(this.master.REF_NO)) {
            this.master.REF_NO = this.master.REF_NO + "," + item.REF_NO
          } else {
            this.master.REF_NO = item.REF_NO;
          }

          this.master.TCO_BUSPARTNER_PK = item.SUPPLIER_PK;
          this.master.PARTNER_NAME = item.PARTNER_NAME;
          // this.master.COST_CENTER_PK = ;   
          this.master.PL_NM = item.PL_NM;
          // this.master.WH_PK = ;

          this.InputProcess2(insertRow);

          this.$refs.grdDetail.addRowStruct(insertRow);
        });
        this.TotalAmount();
      }
    },

    onClickStockReq() {
      this.$refs.refStockRequest.modelSearch.P_TCO_COMPANY_PK = this.fCompany;
      this.$refs.refStockRequest.modelSearch.P_STATUS = "4";
      this.$refs.refStockRequest.isPopYN = true;
      this.reqDialogIsShow = true;
    },
    callBackStockReq(objData) {
      if (objData) {
        objData.forEach(item => {
          // console.log(item );

          let insertRow = {};
          insertRow.PK = this._uniqueID();;
          insertRow.SEQ = (this.$refs.grdDetail.getDataSource().length + 1);
          insertRow.REF_NO = item.REF_NO;
          insertRow.REQ_ITEM_PK = item.ITEM_PK;
          insertRow.REQ_ITEM_CODE = item.ITEM_CODE;
          insertRow.REQ_ITEM_NAME = item.ITEM_NAME;
          insertRow.INCOME_ITEM_PK = item.ITEM_PK;
          insertRow.IN_ITEM_CODE = item.ITEM_CODE;
          insertRow.IN_ITEM_NAME = item.ITEM_NAME;
          insertRow.REQ_QTY = item.REQ_QTY_01;
          insertRow.REQ_UOM = item.REQ_UOM_01;
          insertRow.IN_QTY = item.REQ_QTY_01;
          insertRow.IN_UOM = item.REQ_UOM_01;
          insertRow.UNIT_PRICE = item.UNIT_PRICE;

          insertRow.ITEM_AMOUNT = item.AMOUNT;
          insertRow.VAT_RATE = item.VAT_RATE;
          insertRow.VAT_AMOUNT = item.VAT_AMOUNT;
          insertRow.TOTAL_AMOUNT = item.TOTAL_AMT;

          insertRow.ACCOUNT_NAME = item.AC_NM;
          insertRow.TAC_ABACCTCODE_PK = item.TAC_ABACCTCODE_PK;
          insertRow.PL_NM = item.PL_NM;
          insertRow.TAC_ABPL_PK = item.TAC_ABPL_PK;
          insertRow.BUDGET_NM = item.BUDGET_NM;
          insertRow.TAC_ABBUDGET_PK = item.TAC_ABBUDGET_PK;
          insertRow.TLG_ST_INCOME_M_PK = this.master.PK;
          insertRow.TLG_ST_INCOME_REQ_D_PK = item.PK;
          insertRow.TLG_SA_SALEORDER_M_PK = item.TLG_SA_SALEORDER_M_PK;

          insertRow._rowstatus = "i";

          this.InputProcess2(insertRow);

          this.$refs.grdDetail.addRowStruct(insertRow);
        });
        this.TotalAmount();

        if (this._hasValue(this.master.REF_NO)) {
          this.master.REF_NO = this.master.REF_NO + "," + item.SLIP_NO;
        } else {
          this.master.REF_NO = item.SLIP_NO;
        }

        this.master.TCO_BUSPARTNER_PK = item.SUPPLIER_PK;
        this.master.PARTNER_NAME = item.PARTNER_NAME;
        // this.master.COST_CENTER_PK = ;   
        this.master.PL_NM = item.PL_NM;
        // this.master.WH_PK = ;       
      }
      this.reqDialogIsShow = false;

    },

    onClickButton(obj) {
      switch (obj) {
        case "btnCalAmt":
          this.objClick = "btnCalAmt";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_to_auto_calculate_amount ")
          );
        case "btnSearch":
          break;
        case "btnAddNew":
          this.onAddNew_Master();
          this.master._rowstatus = "INSERT";
          break;
        case "btnSaveMaster":
          this.objClick = "btnSaveMaster";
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
        case "btnSubmit":
          this.objClick = "btnSubmit";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_submit"), "warning");
          break;
        case "btnCancel":
          this.objClick = "btnCancel";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_cancel"), "warning");
          break;
        case "btnPrint":
          this.objClick = "btnPrint";
          this.report("xlsx");
          break;
        case "btnAgreeCF":
          if (this.objClick == "btnCalAmt") {
            this.OnProcess('CAL-AMOUNT');
          } else if (this.objClick == "btnSaveMaster" || this.objClick == "btnDelete") {
            let action = "";
            if (this.objClick == "btnSaveMaster") {

              if (this.master.PK == "") {
                this.master._rowstatus = "INSERT";
                action = "insert";
              } else {
                this.master._rowstatus = "UPDATE";
                action = "update";
              }
            } else {
              this.master._rowstatus = "DELETE";
              action = "delete";
            }
            this.controlMaster(action);

          } else if (this.objClick == "btnSubmit") {
            this.onSubmit('SUBMIT');
          } else if (this.objClick == "btnCancel") {
            this.onSubmit('CANCEL');

          }
          break;
      }

    },
    async onSubmit(action) {
      const dso = {
        type: "process",
        updpro: "LG_PRO_5030021_SUBMIT",
        para: [action, this.master.PK],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t("success"));
        this.controlMaster("select");
      }
    },

    onAddNew_Master() {

      this.master.PK = "";
      this.master.SLIP_NO = "***New P/O***";

      this.master.AP_DATE = '';
      this.master.IN_DATE = this._CurrentDate("");
      this.master.INPUT_DATE = this._CurrentDate("");
      this.master.INPUT_HOUR = '';
      this.master.CHARGER_PK = this.user.THR_ABEMP_PK;
      this.master.CHARGER_NAME = this.user.USER_NAME;
      this.master.TRANSTYPE = '';
      this.master.TLG_IN_WAREHOUSE_PK = this.lstWareHouse.length > 0 ? this.lstWareHouse[0].PK : "";
      this.master.TLG_CO_COST_CENTER_PK = "";
      this.master.PL_PK = "";
      this.master.PL_NM = "";
      this.master.TCO_BUSPARTNER_PK = "";
      this.master.PARTNER_NAME = "";
      this.master.DESCRIPTION = "";
      this.master.STATUS = "NEW";
      this.master.REF_NO = "";
      this.master.ITEM_AMT = 0;
      this.master.TAX_AMT = 0;
      this.master.TOTAL_AMT = 0;
      this.master.CCY = this.formatNumber.CCY;
      this.master.EX_RATE = 1;
      this.master.SLIP_TYPE = this.lstSlipType.length > 0 ? this.lstSlipType[0].CODE : "";
      this.master.TCO_COMPANY_PK = this.fCompany;
      this.master.STATUS_CODE = "0";
      // })

      console.log(this.formatNumber.CCY)
      this.calculateAPDate();

      this.$refs.grdDetail.Clear();
    },

    onClickLabel(obj) {
      if (this.isPopYN) {
        return;
      }
      switch (obj) {
        case "SUPPLIER":
          this.$refs.partnerDialog.dialogIsShow = true;
          break;
        case "PL":
          this.objClick = "MASTER"
          this.header = [{
              dataField: "PL_CD",
              caption: this.$t("pl_code"),
              width: 200
            },
            {
              dataField: "PL_NM",
              caption: this.$t("pl_nm")
            },
            {
              dataField: "PLC_CD",
              caption: this.$t("plc_cd"),
              width: 200
            },
            {
              dataField: "PLC_NM",
              caption: this.$t("plc_nm")
            }
          ];
          this.dialogTitle = this.$t("pl_center");
          this.codeLabel = this.$t("pl_code");
          this.nameLabel = this.$t("pl_name");
          this.dynamicHeader = this.header;
          this.procedure = "AC_SEL_PL_COMM_POPUP";
          this.moreParas = ["PL"];
          this.autoSearch = true;
          this.$refs.plmmDialog.dialogIsShow = true;

          break;
      }
    },

    mappingPartner(item) {
      if (item) {
        this.master.TCO_BUSPARTNER_PK = item.PK;
        this.master.PARTNER_NAME = item.PARTNER_ID + " - " + item.PARTNER_NAME;
      }
    },

    isPaneView() {
      if (!this.isLoadPage) return
      this.isShowLeft = !this.isShowLeft
    },

    isColsView() {
      if (!this.isLoadPage) return
      this.isShowHideCols = !this.isShowHideCols
      this.$refs.grdDetail.reRender();
    },

    myOnResize2(val) {
      try {
        console.log("VAL2")
        console.log(val.currentTarget.innerWidth)
        console.log(val.currentTarget.innerHeight)
      } catch (error) {

      }

    },
    async report() {

      let that = this;
      this.isProcessing = true;
      let dso = {
        type: "grid",
        selpro: 'LG_RPT_5030021_1',
        para: [this.master.PK],
      };

      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        var workbook = new ExcelJS.Workbook();
        var worksheet = workbook.addWorksheet('Main sheet');

        var headerDraw = false;
        let start = 5;
        let left = 2;

        var currRow = start;
        var currCol = left;
        const rowH1 = worksheet.getRow(currRow);
        rowH1.getCell(2).value = '입고일자'
        rowH1.getCell(3).value = '거래처'
        rowH1.getCell(4).value = '품번'
        rowH1.getCell(5).value = '품명'
        rowH1.getCell(6).value = '규격'
        rowH1.getCell(7).value = '단위'
        rowH1.getCell(8).value = '수량'
        rowH1.getCell(9).value = '단가'
        rowH1.getCell(10).value = '금액'
        rowH1.getCell(11).value = '부가세'
        rowH1.getCell(12).value = '합계액'
        rowH1.getCell(13).value = '입고번호'
        rowH1.getCell(14).value = 'PO번호'
        this.cellFormat(rowH1.getCell(2), true, false)
        this.cellFormat(rowH1.getCell(3), true, false)
        this.cellFormat(rowH1.getCell(4), true, false)
        this.cellFormat(rowH1.getCell(5), true, false)
        this.cellFormat(rowH1.getCell(6), true, false)
        this.cellFormat(rowH1.getCell(7), true, false)
        this.cellFormat(rowH1.getCell(8), true, false)
        this.cellFormat(rowH1.getCell(9), true, false)
        this.cellFormat(rowH1.getCell(10), true, false)
        this.cellFormat(rowH1.getCell(11), true, false)
        this.cellFormat(rowH1.getCell(12), true, false)
        this.cellFormat(rowH1.getCell(13), true, false)
        this.cellFormat(rowH1.getCell(14), true, false)

        currRow = currRow + 1;

        const rowH2 = worksheet.getRow(currRow);
        rowH2.getCell(2).value = 'Date'
        rowH2.getCell(3).value = 'Supplier'
        rowH2.getCell(4).value = 'Item Number'
        rowH2.getCell(5).value = 'Item Name'
        rowH2.getCell(6).value = 'Specification'
        rowH2.getCell(7).value = 'Unit'
        rowH2.getCell(8).value = 'Q\'ty'
        rowH2.getCell(9).value = 'Unit Price'
        rowH2.getCell(10).value = 'Amount'
        rowH2.getCell(11).value = 'VAT'
        rowH2.getCell(12).value = 'Total Amount'
        rowH2.getCell(13).value = 'GR Number'
        rowH2.getCell(14).value = 'PO Number'
        this.cellFormat(rowH2.getCell(2), true, true)
        this.cellFormat(rowH2.getCell(3), true, true)
        this.cellFormat(rowH2.getCell(4), true, true)
        this.cellFormat(rowH2.getCell(5), true, true)
        this.cellFormat(rowH2.getCell(6), true, true)
        this.cellFormat(rowH2.getCell(7), true, true)
        this.cellFormat(rowH2.getCell(8), true, true)
        this.cellFormat(rowH2.getCell(9), true, true)
        this.cellFormat(rowH2.getCell(10), true, true)
        this.cellFormat(rowH2.getCell(11), true, true)
        this.cellFormat(rowH2.getCell(12), true, true)
        this.cellFormat(rowH2.getCell(13), true, true)
        this.cellFormat(rowH2.getCell(14), true, true)

        currRow = currRow + 1;

        var sumQty = 0;
        var sumAmount = 0;
        var sumTotalAmount = 0;

        for (var i in result) {

          if (!headerDraw) {
            // currCol = left;
            // const row = worksheet.getRow(currRow);

            // var val = result[i];
            // for(var j in val){

            //   var sub_key = j;
            //   var sub_val = val[j];
            //   console.log(sub_key);

            //   if(sub_key != '_rowstatus'){

            //     const cell = row.getCell(currCol)
            //     this.cellFormat(cell)
            //     cell.value = this.$t(sub_key)

            //     currCol = currCol+1;
            //   }

            // }
            // currRow = currRow + 1;
            headerDraw = true;
          }

          currCol = left;

          const row2 = worksheet.getRow(currRow);
          var key = i;
          var val = result[i];
          // for(var j in val){

          //   console.log(j);

          //     var sub_key = j;
          //     var sub_val = val[j];
          //     if(sub_key != '_rowstatus'){
          //         const cell2 = row2.getCell(currCol)
          //         cell2.value = sub_val
          //         currCol = currCol+1;
          //     }
          //     // console.log(sub_key);
          // }

          row2.getCell(2).value = val['IN_DATE'];
          row2.getCell(3).value = val['PARTNER_NAME'];
          row2.getCell(4).value = val['ITEM_CODE'];
          row2.getCell(5).value = val['ITEM_NAME'];
          row2.getCell(6).value = val['SPECIFICATION'];
          row2.getCell(7).value = val['IN_UOM'];
          row2.getCell(8).value = val['IN_QTY'];
          row2.getCell(9).value = val['UNIT_PRICE'];
          row2.getCell(10).value = val['ITEM_AMOUNT'];
          row2.getCell(11).value = val['VAT_AMOUNT'];
          row2.getCell(12).value = val['TOTAL_AMOUNT'];
          row2.getCell(13).value = val['GR_NO'];
          row2.getCell(14).value = val['PO_NO'];
          this.cellFormat(row2.getCell(2))
          this.cellFormat(row2.getCell(3))
          this.cellFormat(row2.getCell(4))
          this.cellFormat(row2.getCell(5))
          this.cellFormat(row2.getCell(6))
          this.cellFormat(row2.getCell(7))
          this.cellFormat(row2.getCell(8))
          this.cellFormat(row2.getCell(9))
          this.cellFormat(row2.getCell(10))
          this.cellFormat(row2.getCell(11))
          this.cellFormat(row2.getCell(12))
          this.cellFormat(row2.getCell(13))
          this.cellFormat(row2.getCell(14))
          this.cellNumberFormat(row2.getCell(8), 1)
          this.cellNumberFormat(row2.getCell(9), 2)
          this.cellNumberFormat(row2.getCell(10), 2)
          this.cellNumberFormat(row2.getCell(11), 2)
          this.cellNumberFormat(row2.getCell(12), 2)

          sumQty = sumQty + Number(val['IN_QTY']);
          sumAmount = sumAmount + Number(val['ITEM_AMOUNT']);
          sumTotalAmount = sumTotalAmount + Number(val['TOTAL_AMOUNT']);

          currRow = currRow + 1;
        }

        worksheet.mergeCells(currRow, 2, currRow, 3);
        worksheet.getRow(currRow).getCell(2).value = 'Grand Total'
        worksheet.getRow(currRow).getCell(8).value = sumQty
        worksheet.getRow(currRow).getCell(10).value = sumAmount
        worksheet.getRow(currRow).getCell(12).value = sumTotalAmount

        this.cellNumberFormat(worksheet.getRow(currRow).getCell(8), 1)
        // this.cellNumberFormat(worksheet.getRow(currRow).getCell(9),2)
        this.cellNumberFormat(worksheet.getRow(currRow).getCell(10), 2)
        // this.cellNumberFormat(worksheet.getRow(currRow).getCell(11),2)
        this.cellNumberFormat(worksheet.getRow(currRow).getCell(12), 2)

        for (let i = 2; i < 15; i++) {

          try {
            this.cellFormat(worksheet.getRow(currRow).getCell(i))
          } catch (error) {

          }

        }

        worksheet.columns.forEach(column => {
          const lengths = column.values.map(v => v.toString().length);
          const maxLength = Math.max(...lengths.filter(v => typeof v === 'number'));
          column.width = maxLength * 1.65;
        });

        const headerRow = worksheet.getRow(2);
        headerRow.height = 30;

        headerRow.getCell(2).value = "입고처리전표(ERP-수입 Overseas)";
        headerRow.getCell(2).font = {
          name: "Times New Roman",
          size: 22
        };
        headerRow.getCell(2).alignment = {
          horizontal: "left"
        };

        worksheet.mergeCells(2, 2, 2, 14);

        workbook.xlsx.writeBuffer().then(function (buffer) {
          saveAs(new Blob([buffer], {
            type: 'application/octet-stream'
          }), '5030021_' + that.user.USER_ID + '.xlsx');
        });

      } else {

      }

      this.isProcessing = false;

    },

    cellFormat(excelCell, header, borderEx) {

      if (header == true) {
        excelCell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: {
            argb: "ccffff",
          },
        };
        excelCell.font = {
          color: {
            argb: "000000"
          },
          size: '12',
          bold: true
        };
        excelCell.alignment = {
          horizontal: 'center'
        };
      } else {
        excelCell.font = {

          size: '11'
        };
      }

      if (borderEx == true) {
        excelCell.border = {
          left: {
            style: "thin",
            color: {
              argb: "000000"
            }
          },
          right: {
            style: "thin",
            color: {
              argb: "000000"
            }
          },

          bottom: {
            style: "thin",
            color: {
              argb: "000000"
            }
          },
        };

      } else if (borderEx == false) {
        excelCell.border = {
          left: {
            style: "thin",
            color: {
              argb: "000000"
            }
          },
          right: {
            style: "thin",
            color: {
              argb: "000000"
            }
          },
          top: {
            style: "thin",
            color: {
              argb: "000000"
            }
          },

        };
      } else {
        excelCell.border = {
          left: {
            style: "thin",
            color: {
              argb: "000000"
            }
          },
          right: {
            style: "thin",
            color: {
              argb: "000000"
            }
          },
          top: {
            style: "thin",
            color: {
              argb: "000000"
            }
          },
          bottom: {
            style: "thin",
            color: {
              argb: "000000"
            }
          },
        };
      }
    },
    cellNumberFormat(excelCell, de) {
      var d = 0
      if (de) {
        if (typeof de === 'number') {
          d = de
        }
      }

      if (
        excelCell.value === "null" ||
        excelCell.value === ""
      ) {
        excelCell.value = "";
      } else if (
        Number(excelCell.value) == 0) {
        excelCell.value = "0";
      }

      var n1 = parseFloat(excelCell.value)
        .toFixed(d)
        .toString();
      var x = n1.split(".");
      var x1 = x[0];
      var x2 = x.length > 1 ? "." + x[1] : "";
      excelCell.value = x1.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + x2;

      excelCell.alignment = {
        horizontal: "right",
      };
    }

  }
};
</script>

<style></style>
