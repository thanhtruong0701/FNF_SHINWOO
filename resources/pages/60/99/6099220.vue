  <!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
  <v-container fluid v-resize="onResize" class="pa-2">
    <v-row no-gutters class="pl-2">
      <v-col v-if="showLeft" :cols="12 - RightCols">
        <v-card class="pa-2">
          <v-row dense>
            <v-col md="2">
              <BaseSelect :label="$t('company')" v-model="selected_company" :lstData="company_list" item-value="PK"
                item-text="TEXT" />
            </v-col>
            <v-col md="2">
              <BaseSelect :label="$t('biz_place')" v-model="lstBizplace" :lstData="bizPlaceList" item-value="PK"
                item-text="TEXT" />
            </v-col>
            <v-col md="1">
              <datePicker :label="$t('month')" :type="'month'" @returnValue="month = $event"></datePicker>
            </v-col>
            <v-col md="2">
              <BaseDatePicker default :label="$t('date_from')" v-model="dt_from" />
            </v-col>
            <v-col md="2">
              <BaseDatePicker default :label="$t('date_to')" v-model="dt_to" />
            </v-col>
            <v-col md="3" class="d-flex justify-end">
              <BaseButton icon_type="search" btn_type="icon" :btn_text="$t('search')" :disabled="isProcessing"
                @onclick="onSearch" />
              <v-btn icon tile :color="currentTheme" @click="toggleLeft">
                <v-icon>mdi-skip-previous</v-icon>
              </v-btn>
              <v-btn icon tile :color="currentTheme" @click="toggleRight">
                <v-icon>mdi-skip-next</v-icon>
              </v-btn>
            </v-col>
          </v-row>
          <v-row>
            <v-col md="2">
              <BaseSelect :label="$t('form_no')" v-model="selected_form_no" :lstData="form_no_list" item-text="NAME"
                item-value="CODE" />
            </v-col>
            <v-col md="2">
              <v-text-field clearable dense hide-details :label="$t('serial_no')" v-model="SERIAL_NO"></v-text-field>
            </v-col>
            <v-col md="2">
              <v-text-field clearable dense hide-details :label="$t('sale_taxcode')"
                v-model="sale_taxcode"></v-text-field>
            </v-col>
            <v-col md="2">
              <v-text-field clearable dense hide-details :label="$t('seller_name')" v-model="seller_name"></v-text-field>
            </v-col>
            <v-col md="2">
              <BaseSelect :label="$t('voucher_io')" v-model="lstVoucherIO" :lstData="voucherIOList" item-value="CODE"
                item-text="NAME" @change="onChangVoucher" />
            </v-col>
            <v-col md="2">
              <BaseSelect :label="$t('trans_type')" v-model="lstTransType" :lstData="transTypeList" item-value="CODE"
                item-text="NAME" @change="onChangeTrans">
                <template v-slot:append>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme" @click="onFillALL">mdi-eraser</v-icon>
                    </template>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onFillTransType" v-on="on">
                        <v-icon>mdi-content-duplicate</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("fill") }}</span>
                  </v-tooltip>
                </template>
              </BaseSelect>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="4">
              <BaseInput :label="$t('account_ar')" v-model="txt_AccCd_DR"
                @dblClick="$refs.accountDialog1.dialogIsShow = true">
                <template v-slot:append>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme"
                        @click="$refs.accountDialog1.dialogIsShow = true">mdi-window-restore</v-icon>
                    </template>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme"
                        @click="txt_AccNm_DR = '', txt_AccCd_DR = '', txt_AccPk_DR = ''">mdi-eraser</v-icon>
                    </template>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme" @click="onFillDR">mdi-content-duplicate</v-icon>
                    </template>
                  </v-tooltip>
                </template>
              </BaseInput>
            </v-col>
            <v-col md="4">
              <BaseInput :label="$t('account_cr_rev')" v-model="txt_AccCd_CR_REV"
                @dblClick="$refs.accountDialog2.dialogIsShow = true">
                <template v-slot:append>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme"
                        @click="$refs.accountDialog2.dialogIsShow = true">mdi-window-restore</v-icon>
                    </template>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme"
                        @click="txt_AccNm_CR_REV = '', txt_AccCd_CR_REV = '', txt_AccPk_CR_REV = ''">mdi-eraser</v-icon>
                    </template>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme" @click="onFillREV">mdi-content-duplicate</v-icon>
                    </template>
                  </v-tooltip>
                </template>
              </BaseInput>
            </v-col>
            <v-col md="4">
              <BaseInput :label="$t('account_cr_vat')" v-model="txt_AccCd_CR_VAT"
                @dblClick="$refs.accountDialog3.dialogIsShow = true">
                <template v-slot:append>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme"
                        @click="$refs.accountDialog3.dialogIsShow = true">mdi-window-restore</v-icon>
                    </template>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme"
                        @click="txt_AccNm_CR_VAT = '', txt_AccCd_CR_VAT = '', txt_AccPk_CR_VAT = ''">mdi-eraser</v-icon>
                    </template>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme" @click="onFillVAT">mdi-content-duplicate</v-icon>
                    </template>
                  </v-tooltip>
                </template>
              </BaseInput>
            </v-col>
          </v-row>
          <v-row>
            <v-col md="12">
              <div class="d-flex justify-end">
                <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onSave" :disabled="isProcessing" />
                <!-- Confirm -->
                <BaseButton icon_type="confirm" :btn_text="$t('process')" :disabled="!btnConfirm"
                  @onclick="onProcess_M()" />
                <!-- Cancel -->
                <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="!btnCancel" @onclick="onCancel_M()" />
                <!-- Replace -->
                <BaseButton icon_type="sync" :btn_text="$t('reverse')" :disabled="!btnReplace"
                  @onclick="onReplicate_M()" />
              </div>
            </v-col>
          </v-row>
          <v-row>
            <v-col>
              <!-- <DataGridView  -->
              <BaseGridView column-resizing-mode="widget" ref="grdAPInvoiceReview" :auto_load="false"
                :selectionmode="'checkbox'" :max_height="limitHeight - 60" :header="grd_header_m" @cellClick="onCellClick"
                :filterRow="true" sel_procedure="EI_SEL_6099220_1_NOCACHE" :filter_paras="[
                  this.tei_company_pk,
                  this.dt_from,
                  this.dt_to,
                  this.selected_form_no,
                  this.SERIAL_NO,
                  this.sale_taxcode,
                  this.seller_name,
                ]" upd_procedure="AC_UPD_6099220_10" :update_paras="['PK',
  'TAC_ABACCTCODE_PK_DR_EXP',
  'TAC_ABACCTCODE_PK_CR_AP',
  'TAC_ABACCTCODE_PK_DR_VAT',
]" />
            </v-col>
          </v-row>
        </v-card>
      </v-col>
      <v-col class="pa-1" v-if="showRight" :cols="RightCols">
        <v-card class="pa-1">
          <v-row dense>
            <v-col md="2">
              <v-btn icon tile v-if="showRight" :color="currentTheme" @click="toggleLeft">
                <v-icon>mdi-skip-previous</v-icon>
              </v-btn>
              <v-btn icon tile v-if="showRight" :color="currentTheme" @click="toggleRight">
                <v-icon>mdi-skip-next</v-icon>
              </v-btn>

            </v-col>
            <v-col md="7">
              <BaseSelect :label="$t('purpose_account')" v-model="lstMCode" :lstData="mCodeList" item-value="CODE"
                item-text="NAME" />
            </v-col>
            <v-col md="1">
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onFill" v-on="on">
                    <v-icon>mdi-content-duplicate</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("fill", "common") }}</span>
              </v-tooltip>
            </v-col>
            <v-col md="1">
              <BaseButton icon_type="search" btn_type="icon" :btn_text="$t('search')" :disabled="isProcessing"
                @onclick="onSearchD" />
            </v-col>
            <v-col md="1">
              <BaseButton icon_type="save" btn_type="icon" :btn_text="$t('save')" :disabled="isProcessing"
                @onclick="onSaveD" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="12">
              <div class="d-flex justify-end">
                <!-- Copy -->
                <BaseButton icon_type="view" :btn_text="$t('view')" :disabled="!btnCopy" @onclick="onView()" />
                <!-- Confirm -->
                <BaseButton icon_type="confirm" :btn_text="$t('process')" :disabled="!btnConfirm"
                  @onclick="onProcess()" />
                <!-- Cancel -->
                <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="!btnCancel" @onclick="onCancel()" />
                <!-- Replace -->
                <BaseButton icon_type="sync" :btn_text="$t('reverse')" :disabled="!btnReplace" @onclick="onReplicate()" />
              </div>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col>
              <DataGridView ref="gridview" :autoresize="false" :header="grd_header_d" :height="limitHeightmin"
                select_mode="Multiple" :sel_procedure="this.selectProcedure" upd_procedure="EI_UPD_6099220_3"
                :update_paras="[
                  'PK',
                  'M_CODE'
                ]" :filter_paras=this.filter_paras :menu_cd="'6099220'" selectionmode="multiplerowsextended"
                @onSelectionChanged="selectionGrid" :filterRow="true" allow-cookie />
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <view-einvoice-pdf-dialog ref="ViewEInvoicePDFDialog" :src_pdfUrl="pdfUrl"></view-einvoice-pdf-dialog>
  </v-container>
</template>

  <!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
import moment from "moment";
import ViewEInvoicePDFDialog from "@/components/dialog/ViewEInvoicePDFDialog.vue";
export default {
  /*############### DEFAULT #######################*/
  layout: "default",
  middleware: "user",
  /*############### components ####################*/
  components: { "view-einvoice-pdf-dialog": ViewEInvoicePDFDialog },
  /*############### data ##########################*/
  data: () => ({
    grd_header_m: [],
    grd_header_d: [],
    item_pk: 0,
    file: null,
    selected_company: "",
    company_list: [],
    selected_form_no: "",
    form_no_list: [],
    SERIAL_NO: "",
    sale_taxcode: "",
    selected_status: "",
    status_list: [],
    seller_name: "",
    macqt: "",
    date_from: new Date(),
    date_to: new Date(),
    dt_from: "",
    dt_to: "",
    pdfUrl: "",
    tei_einvoice_cloud_pk: "",
    form_no: "",
    pdfUrlRow: "",
    RightCols: 7,
    selected_rows: [],
    showRight: true,
    showLeft: true,
    isShowReportDialog: false,
    bizPlaceList: [],
    tei_company_pk: 0,
    html_handler: null,
    lstBizplace: "",
    lstMCode: "",
    mCodeList: [],
    filter_paras: [],
    selectProcedure: "EI_SEL_6099220_2_NOCACHE",
    status_show: "mid",
    arrGridData: [],
    listNature: [],
    month: "",
    btnCopy: true,
    btnConfirm: true,
    btnCancel: true,
    btnReplace: true,
    voucherIOList: [],
    lstVoucherIO: "",
    transTypeList: [],
    lstTransType: "",
    txt_AccNm_DR: "",
    txt_AccPk_DR: "",
    txt_AccCd_DR: "",
    txt_AccNm_CR_REV: "",
    txt_AccCd_CR_REV: "",
    txt_AccPk_CR_REV: "",
    txt_AccNm_CR_VAT: "",
    txt_AccCd_CR_VAT: "",
    txt_AccPk_CR_VAT: "",

  }),
  /*############### created #######################*/
  async created() {
    this.grdHeader();
    this.getListCodes("company");
    this.getListCodes("form_no");
    this.getListCodes("biz_place");
    this.getListCodes("tei_company_pk");
    this.grdHeader_detail();
    this.getListCodes("trans-type");

  },
  /*############### watch ######################*/
  watch: {
    selected_company(val) {
      this.getListCodes("form_no");
      this.getListCodes("biz_place");
      this.getListCodes("tei_company_pk");
      this.getListCodes("trans-type");

    },
    month(val) {
      if (val) {
        this.dt_from = val + "01";
        this.dt_to = val + this._maxDateOfMonth(val);
      }
    },
  },
  /*############### computed ######################*/
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.60; //1366x768
      } else {
        return this.windowHeight * 0.74; //1920x1080
      }
    },
    limitHeightmin() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.76; //1366x768
      } else {
        return this.windowHeight * 0.83; //1920x1080
      }
    },
    gridHeight() {
      return this.formContainerHeight - 250;
    },
    masterContainerHeight() {
      return this.formContainerHeight - 250;
    },

  },
  /*############### mounted #######################*/
  mounted() {
    //this.$refs.grdAPInvoiceReview.loadData();
  },

  /*############### methods #######################*/
  methods: {

    getDataAP() {
      jQuery.support.cors = true;
      $.ajax({
        type: "POST",
        url: "http://genuclouding.com/wseinvoice/BSService.asmx/Get_Data_AP_Einvoice",
        data: {
          p_tei_company_pk: this.tei_company_pk,
          p_dt_from: this.dt_from,
          p_dt_to: this.dt_to
        },
        dataType: "text",
        crossDomain: true,
        success: this.OnSuccessCall,
        error: this.OnErrorCall,
      });
    },

    async OnSuccessCall(response) {

    },

    OnErrorCall(response) {

    },

    toggleRight() {
      if (this.status_show == "mid" && this.status_show != "right") {
        this.RightCols = 0;
        this.showRight = false;
        this.showLeft = true;
        this.status_show = "right";
        this.$refs.grdAPInvoiceReview.loadData();
      }
      else if (this.status_show != "right" && this.status_show == "left") {
        this.RightCols = 7;
        this.showRight = true;
        this.showLeft = true;
        this.status_show = "mid";
      }
    },

    toggleLeft() {
      if (this.status_show == "mid" && this.status_show != "left") {
        this.showRight = true;
        this.showLeft = false;
        this.RightCols = 12;
        this.status_show = "left";
        if (this.filter_paras.length > 0) {
          this.$refs.gridview.loadData();
        }
      }
      else if (this.status_show == "right" && this.status_show != "left") {
        this.RightCols = 7;
        this.showRight = true;
        this.showLeft = true;
        this.status_show = "mid";
      }
    },

    async onGridSelectionChanged(data) {
      this.selected_rows = data;
    },

    async onCellClick({ column, data, rowIndex, rowType }) {
      // const dso_mcode_list = {
      //   type: "list",
      //   selpro: "SYS_SEL_LIST_MCODE",
      //   para: [data.SALE_TAXCODE],
      // };
      // this.mCodeList = await this._dsoCall(
      //   dso_mcode_list,
      //   "select",
      //   false
      // );

      this.filter_paras = [data.PK];
      this.selectProcedure = "EI_SEL_6099220_2_NOCACHE";
      setTimeout(() => {
        this.$refs.gridview.loadData();
      }, 10);
    },

    async onSearch() {
      this.$refs.grdAPInvoiceReview.loadData();
    },

    async getListCodes(pos) {
      switch (pos) {
        case "company":
          const result = await this._getCompanyByUser(this.user.PK);
          if (result) {
            this.company_list = result;
          }
          break;
        case "form_no":
          const dso_form_no_list = await this._getCommonCode("ACEIS010");
          if (dso_form_no_list != null) {
            this.form_no_list = dso_form_no_list
            this.selected_form_no = "ALL"; //  dso_form_no_list[0].CODE;
          }
          break;
        case "biz_place":
          const dso_bizplace_list = {
            type: "list",
            selpro: "SYS_SEL_BIZ_PLACE_V2",
            para: [this.selected_company, this.user.PK],
          };
          this.bizPlaceList = await this._dsoCall(
            dso_bizplace_list,
            "select",
            false
          );

          this.lstBizplace = this.bizPlaceList.length > 0 ? this.bizPlaceList[0].PK : [];

          const dso_mcode_list = {
                    type: "list",
                    selpro: "SYS_SEL_LIST_MCODE",
                    para: [this.selected_company],
                };
                this.mCodeList = await this._dsoCall(
                    dso_mcode_list,
                    "select",
                    false
                );
          break;
        case "tei_company_pk":
          const dso_tei_company_list = {
            type: "list",
            selpro: "SYS_SEL_TEI_COMPANY",
            para: [this.selected_company, this.user.PK],
          };
          let companyList = await this._dsoCall(
            dso_tei_company_list,
            "select",
            false
          );

          // console.log(companyList);
          if (companyList.length > 0) {
            this.tei_company_pk = companyList[0].TEI_COMPANY_PK;
          }

          break;
        case "e-invoice_nature":
          const dso_invoice_nature = await this._getCommonCode("ACEIS100");
          this.listNature = dso_invoice_nature;
          break;

        case "trans-type":
          const commoncode = await this._getCommonCode3(
            [
              "ACJS0300"
            ],
            this.selected_company
          );
          this.voucherIOList = commoncode[0];
          this.lstVoucherIO = "I";

          const dso_trans_type = {
            type: "list",
            selpro: "AC_SEL_TRANS_TYPE_LIST",
            para: [this.selected_company, this.lstVoucherIO],
          };
          this.transTypeList = await this._dsoCall(dso_trans_type, "select", false);

          if (this.transTypeList.length > 0) {
            this.lstTransType = this.transTypeList[0].CODE

            let data_searh = 0;

            this.transTypeList.forEach(item => {
              if (item.CODE == this.lstTransType) {
                data_searh = item.PK;
              }
            })

            const dso_acc_list = {
              type: "list",
              selpro: "AC_SEL_ACCOUNT_LIST",
              para: [data_searh],
            };

            let list_acc = await this._dsoCall(dso_acc_list, "select", false);
            if (list_acc.length > 0) {
              if (this.lstVoucherIO == "I") {   // 1-EXP  2-APC  3-VAT 

                list_acc.forEach(e => {
                  if (e.AC_GRP.substr(0, 3) == "VAT") {

                    this.txt_AccCd_CR_VAT = e.NAME;
                    this.txt_AccPk_CR_VAT = e.CODE;

                  } else if (e.AC_GRP.substr(0, 3) == "EXP") {

                    this.txt_AccPk_DR = e.CODE;
                    this.txt_AccCd_DR = e.NAME;

                  } else {

                    this.txt_AccCd_CR_REV = e.NAME;
                    this.txt_AccPk_CR_REV = e.CODE;
                  }
                });
              }
              else {   // 1-ARD   2-REV    3-VAT

                list_acc.forEach(e => {
                  if (e.AC_GRP.substr(0, 3) == "VAT") {

                    this.txt_AccCd_CR_VAT = e.NAME;
                    this.txt_AccPk_CR_VAT = e.CODE;

                  } else if (e.AC_GRP.substr(0, 3) == "ARD") {

                    this.txt_AccPk_DR = e.CODE;
                    this.txt_AccCd_DR = e.NAME;

                  } else {

                    this.txt_AccCd_CR_REV = e.NAME;
                    this.txt_AccPk_CR_REV = e.CODE;
                  }
                });
              }
            }
          } else {
            this.transTypeList = [];
            this.txt_AccPk_DR = "";
            this.txt_AccCd_DR = "";
            this.txt_AccCd_CR_VAT = "";
            this.txt_AccPk_CR_VAT = "";
            this.txt_AccCd_CR_REV = "";
            this.txt_AccPk_CR_REV = "";
          }
          break;
      }
    },

    changedFromDate(obj) {
      let date_from = moment(obj.value).format("YYYYMMDD");
      this.dt_from = date_from;
    },

    changedToDate(obj) {
      let date_to = moment(obj.value).format("YYYYMMDD");
      this.dt_to = date_to;
    },

    onFill() {
      for (let i = 0; i < this.arrGridData.length; i++) {
        this.$refs.gridview.setCellValue("M_CODE", this.lstMCode, this.arrGridData[i]);
      }
    },

    async onSearchD() {
      let params = "";
      if (this.$refs.grdAPInvoiceReview.getDataSource().length > 0) {
        const dso_mcode_list = {
          type: "list",
          selpro: "SYS_SEL_LIST_MCODE",
          para: [this.$refs.grdAPInvoiceReview.getDataSource()[0].SALE_TAXCODE],
        };
        this.mCodeList = await this._dsoCall(
          dso_mcode_list,
          "select",
          false
        );
      }

      // for (let i = 0; i < this.$refs.grdAPInvoiceReview.getDataSource().length; i++) {
      //   if (i == this.$refs.grdAPInvoiceReview.getDataSource().length - 1) {
      //     params = params + this.$refs.grdAPInvoiceReview.getDataSource()[i].PK;
      //   }
      //   else {
      //     params = params + this.$refs.grdAPInvoiceReview.getDataSource()[i].PK + ",";
      //   }
      // }
      // this.filter_paras = [params];
      this.selectProcedure = "EI_SEL_6099220_2_2_NOCACHE";
      this.filter_paras = [this.tei_company_pk,
      this.dt_from,
      this.dt_to,
      this.selected_form_no,
      this.SERIAL_NO,
      this.sale_taxcode,
      this.seller_name
      ];
      setTimeout(() => {
        this.$refs.gridview.loadData();
      }, 10);

    },
    onSave() {
      this.$refs.grdAPInvoiceReview.saveData();
    },
    onSaveD() {
      this.$refs.gridview.saveData();
    },

    selectionGrid({ selectedRowsData }) {
      this.arrGridData = selectedRowsData.map(x => x.PK);
    },

    grdHeader() {
      console.log("grdHeader");
      this.grd_header_m = [
        { dataField: "STT", width: 80, caption: this.$t("stt"), alignment: "right", dataType: "number", },
        { dataField: "SO_NUMBER", width: 80, caption: this.$t("so_number"), alignment: "right",  },
        { dataField: "SERIAL_NO", width: 100, caption: this.$t("serial_no"), alignment: "left", dataType: "text", },
        { dataField: "INVOICE_NO", width: 100, caption: this.$t("invoice_no"), alignment: "left", dataType: "text", },
        { dataField: "INVOICE_DATE", width: 100, caption: this.$t("invoice_date"), alignment: "left", dataType: "date", },
        { dataField: "SALE_TAXCODE", width: 100, caption: this.$t("sale_taxcode"), alignment: "left", dataType: "text", },
        { dataField: "SALE_COMPANY_NAME", width: 300, caption: this.$t("sale_company_name"), alignment: "left", dataType: "text", },
        { dataField: "SALE_ADDRESS", width: 300, caption: this.$t("sale_address"), alignment: "left", dataType: "text", },
        { dataField: "AMT_EXCLUDE_VAT", width: 100, caption: this.$t("amt_exclude_vat"), alignment: "right",  },
        { dataField: "AMT_VAT", width: 100, caption: this.$t("amt_vat"), alignment: "right",  },
        { dataField: "ITEM11", width: 100, caption: this.$t("chiet_khau_thuong_mai"), alignment: "right",  },
        { dataField: "ITEM12", width: 100, caption: this.$t("tong_phi"), alignment: "right",  },
        { dataField: "AMT_INCLUDE_VAT", width: 100, caption: this.$t("amt_include_vat"), alignment: "right",  },
        { dataField: "CURRENCY", width: 100, caption: this.$t("currency"), alignment: "left", dataType: "text", },
        { dataField: "EX_RATE", width: 100, caption: this.$t("ty_gia"), alignment: "right",  },
        {
            dataField: "TAC_ABACCTCODE_PK_DR_EXP",
            caption: this.$t("tac_abacctcode_pk_dr"),
            visible: false,editable: true
        },
        {
            dataField: "AC_CD_DR",
            caption: this.$t("ac_cd_dr"),editable: true
        },
        {
            dataField: "TAC_ABACCTCODE_PK_CR_AP",
            caption: this.$t("tac_abacctcode_pk_cr_rev"),
            visible: false,editable: true
        },
        {
            dataField: "AC_CD_CR_REV",
            caption: this.$t("ac_cd_cr_rev"),editable: true
        },
        {
            dataField: "TAC_ABACCTCODE_PK_DR_VAT",
            caption: this.$t("tac_abacctcode_pk_cr_vat"),
            visible: false
        },
        {
            dataField: "AC_CD_CR_VAT",
            caption: this.$t("ac_cd_cr_vat"),editable: true
        },
      ];
    },

    grdHeader_detail() {
      this.grd_header_d = [
        { dataField: "INVOICE_DATE", width: 100, caption: this.$t("invoice_date"), alignment: "center", dataType: "date", },
        { dataField: "INVOICE_NO", width: 100, caption: this.$t("invoice_no"), alignment: "right", dataType: "text", },
        { dataField: "STT", width: 80, caption: this.$t("no"), alignment: "center", dataType: "number", },
        // {
        //   dataField: "TCHAT", width: 150, caption: ("tchat"), alignment: "center", dataType: "text",
        //   lookup: {
        //     displayExpr: "NAME",
        //     valueExpr: "CODE",
        //     dataSource: this.listNature
        //   },
        // },
        { dataField: "MHHDVU", width: 100, caption: this.$t("mhhdvu"), alignment: "left", dataType: "text", },
        { dataField: "THHDVU", width: 250, caption: this.$t("thhdvu"), alignment: "left", dataType: "text", },
        { dataField: "DVTINH", width: 100, caption: this.$t("dvtinh"), alignment: "right", dataType: "text", },
        { dataField: "SLUONG", width: 90, caption: this.$t("so_luong"), alignment: "right", dataType: "number", },
        { dataField: "DGIA", width: 100, caption: this.$t("dgia"), alignment: "right", dataType: "number", },
        { dataField: "TLCKHAU", width: 30, caption: this.$t("tlckhau"), alignment: "center", dataType: "number", },
        { dataField: "TSUAT", width: 30, caption: this.$t("tsuat"), alignment: "center", dataType: "number", },
        { dataField: "STCKHAU", width: 30, caption: this.$t("stckhau"), alignment: "center", dataType: "number", },
        { dataField: "THTIEN", width: 120, caption: this.$t("thtien"), alignment: "right", dataType: "number", },
        { dataField: "M_CODE", width: 80, caption: this.$t("mcode_cd"), alignment: "center", dataType: "text", },
        { dataField: "MCODE_NM", width: 250, caption: this.$t("mcode_nm"), alignment: "center", dataType: "text", },
      ];
    },

    onProcess() {
      if (this.sale_taxcode == "") {
        this.showNotification("warning", this.$t("please_input_sale_taxcode"), '');
        return;
      }
      if (this.seller_name == "") {
        this.showNotification("warning", this.$t("please_input_seller_name"), '');
        return;
      }
      this.$axios
        .$post("dso/callproc", {
          proc: "EI_PRO_6099220_4",
          para: [
            this.selected_company,
            this.lstBizplace,
            this.dt_from,
            this.dt_to,
            this.sale_taxcode,
            this.seller_name,
            this.selected_form_no
          ],
        })
        .then((res) => {
          if (res) {
            this.showNotification("success", this.$t("process_success"), "", 10000);
          } else {
            this.showNotification('danger', `${this.$t('process_failed_at_file')}`, res.data.message, 5000)
          }
        });

    },

    onProcess_M() {
      if (this.sale_taxcode == "") {
        this.showNotification("warning", this.$t("please_input_sale_taxcode"), '');
        return;
      }
      if (this.seller_name == "") {
        this.showNotification("warning", this.$t("please_input_seller_name"), '');
        return;
      }
      this.$axios
        .$post("dso/callproc", {
          proc: "EI_PRO_6099220_7",
          para: [
            this.selected_company,
            this.lstBizplace,
            this.dt_from,
            this.dt_to,
            this.sale_taxcode,
            this.seller_name,
            this.selected_form_no
          ],
        })
        .then((res) => {
          if (res) {
            this.showNotification("success", this.$t("process_success"), "", 10000);
          } else {
            this.showNotification('danger', `${this.$t('process_failed_at_file')}`, res.data.message, 5000)
          }
        });

    },
    onCancel() {
      if (this.sale_taxcode == "") {
        this.showNotification("warning", this.$t("please_input_sale_taxcode"), '');
        return;
      }
      if (this.seller_name == "") {
        this.showNotification("warning", this.$t("please_input_seller_name"), '');
        return;
      }
      this.$axios
        .$post("dso/callproc", {
          proc: "EI_PRO_6099220_5",
          para: [
            this.selected_company,
            this.lstBizplace,
            this.dt_from,
            this.dt_to,
            this.sale_taxcode,
            this.seller_name,
            this.selected_form_no
          ],
        })
        .then((res) => {
          if (res) {
            this.showNotification("success", this.$t("process_success"), "", 10000);
          } else {
            this.showNotification('danger', `${this.$t('process_failed_at_file')}`, res.data.message, 5000)
          }
        });

    },

    onCancel_M() {
      if (this.sale_taxcode == "") {
        this.showNotification("warning", this.$t("please_input_sale_taxcode"), '');
        return;
      }
      if (this.seller_name == "") {
        this.showNotification("warning", this.$t("please_input_seller_name"), '');
        return;
      }
      this.$axios
        .$post("dso/callproc", {
          proc: "EI_PRO_6099220_8",
          para: [
            this.selected_company,
            this.lstBizplace,
            this.dt_from,
            this.dt_to,
            this.sale_taxcode,
            this.seller_name,
            this.selected_form_no
          ],
        })
        .then((res) => {
          if (res) {
            this.showNotification("success", this.$t("process_success"), "", 10000);
          } else {
            this.showNotification('danger', `${this.$t('process_failed_at_file')}`, res.data.message, 5000)
          }
        });

    },

    onReplicate() {
      if (this.sale_taxcode == "") {
        this.showNotification("warning", this.$t("please_input_sale_taxcode"), '');
        return;
      }
      if (this.seller_name == "") {
        this.showNotification("warning", this.$t("please_input_seller_name"), '');
        return;
      }
      this.$axios
        .$post("dso/callproc", {
          proc: "EI_PRO_6099220_6",
          para: [
            this.selected_company,
            this.lstBizplace,
            this.dt_from,
            this.dt_to,
            this.sale_taxcode,
            this.seller_name,
            this.selected_form_no
          ],
        })
        .then((res) => {
          if (res) {
            this.showNotification("success", this.$t("process_success"), "", 10000);
          } else {
            this.showNotification('danger', `${this.$t('process_failed_at_file')}`, res.data.message, 5000)
          }
        });

    },

    onReplicate_M() {
      if (this.sale_taxcode == "") {
        this.showNotification("warning", this.$t("please_input_sale_taxcode"), '');
        return;
      }
      if (this.seller_name == "") {
        this.showNotification("warning", this.$t("please_input_seller_name"), '');
        return;
      }
      this.$axios
        .$post("dso/callproc", {
          proc: "EI_PRO_6099220_9",
          para: [
            this.selected_company,
            this.lstBizplace,
            this.dt_from,
            this.dt_to,
            this.sale_taxcode,
            this.seller_name,
            this.selected_form_no
          ],
        })
        .then((res) => {
          if (res) {
            this.showNotification("success", this.$t("process_success"), "", 10000);
          } else {
            this.showNotification('danger', `${this.$t('process_failed_at_file')}`, res.data.message, 5000)
          }
        });

    },

    onView() {
      var os = require('os');
      console.log(os.platform());
      //var chilkat = require('@chilkat/ck-node14-win64');

      var pkcs11 = new chilkat.Pkcs11();

      // This example is tested on Windows using a Giesecke and Devrient Sm@rtCafe Expert 3.2 smart card.
      pkcs11.SharedLibPath = "aetpkss1.dll";

      var success = pkcs11.Initialize();
      if (success == false) {
        console.log(pkcs11.LastErrorText);
        return;
      }

      // We need to call Discover to get the slot ID.
      var onlyTokensPresent = true;
      var jsonPkcs11 = new chilkat.JsonObject();
      success = pkcs11.Discover(onlyTokensPresent, jsonPkcs11);
      if (success == false) {
        console.log(pkcs11.LastErrorText);
        return;
      }

      // Make sure we have at least one slot.
      if (jsonPkcs11.SizeOfArray("slot") <= 0) {
        console.log("No occuplied slots.");
        return;
      }

      // Get the ID of the 1st slot
      var slotID = jsonPkcs11.IntOf("slot[0].id");

      // Open a session.
      var readWrite = true;
      success = pkcs11.OpenSession(slotID, readWrite);
      if (success == false) {
        console.log(pkcs11.LastErrorText);
        return;
      }

      // Make it an authenticated session by calling Login.
      var userType = 1;
      // Make sure to use the correct PIN for your smart card..
      var pin = "0000";
      success = pkcs11.Login(userType, pin);
      if (success == false) {
        console.log(pkcs11.LastErrorText);
        success = pkcs11.CloseSession();
        return;
      }

      // Get the certificate (on the smart card) that has a private key.
      var cert = new chilkat.Cert();
      success = pkcs11.FindCert("privateKey", "", cert);
      if (success == true) {
        console.log("Cert with private key: " + cert.SubjectCN);
      }
      else {
        console.log("No certificates having a private key were found.");
        success = pkcs11.CloseSession();
        return;
      }

      // --------------------------------------------------------------------------
      // At this point, we have the cert to be used for signing.
      // Our PDF signing code is the same as for a cert obtained from any other source..

      var pdf = new chilkat.Pdf();

      // Load a PDF to be signed.
      success = pdf.LoadFile("qa_data/pdf/hello.pdf");
      if (success == false) {
        console.log(pdf.LastErrorText);
        success = pkcs11.CloseSession();
        return;
      }

      var json = new chilkat.JsonObject();

      json.UpdateInt("page", 1);
      json.UpdateString("appearance.y", "top");
      json.UpdateString("appearance.x", "left");
      json.UpdateString("appearance.fontScale", "10.0");
      json.UpdateString("signingAlgorithm", "pss");
      json.UpdateString("hashAlgorithm", "sha256");

      var i = 0;
      json.I = i;
      json.UpdateString("appearance.text[i]", "Digitaly signed by: Xyz Widgets, Inc.");
      i = i + 1;
      json.I = i;
      json.UpdateString("appearance.text[i]", "current_dt");
      i = i + 1;
      json.I = i;
      json.UpdateString("appearance.text[i]", "blah blah blah");

      // The certificate is internally linked to the Pkcs11 object, which is currently in an authenticated session.
      success = pdf.SetSigningCert(cert);

      success = pdf.SignPdf(json, "qa_output/out.pdf");
      if (success == false) {
        console.log(pdf.LastErrorText);
        success = pkcs11.CloseSession();
        return;
      }

      // --------------------------------------------------------------------------

      // Revert to an unauthenticated session by calling Logout.
      success = pkcs11.Logout();
      if (success == false) {
        console.log(pkcs11.LastErrorText);
        success = pkcs11.CloseSession();
        return;
      }

      // When finished, close the session.
      // It is important to close the session (memory leaks will occur if the session is not properly closed).
      success = pkcs11.CloseSession();
      if (success == false) {
        console.log(pkcs11.LastErrorText);
        return;
      }

      console.log("Success.");
    },
    async onChangVoucher() {
      const dso_trans_type = {
        type: "list",
        selpro: "AC_SEL_TRANS_TYPE_LIST",
        para: [this.selected_company, this.lstVoucherIO],
      };
      this.transTypeList = await this._dsoCall(dso_trans_type, "select", false);

      if (this.transTypeList.length > 0) {
        this.lstTransType = this.transTypeList[0].CODE

        let data_searh = 0;

        this.transTypeList.forEach(item => {
          if (item.CODE == this.lstTransType) {
            data_searh = item.PK;
          }
        })

        const dso_acc_list = {
          type: "list",
          selpro: "AC_SEL_ACCOUNT_LIST",
          para: [data_searh],
        };

        let list_acc = await this._dsoCall(dso_acc_list, "select", false);
        if (list_acc.length > 0) {
          if (this.lstVoucherIO == "I") {   // 1-EXP  2-APC  3-VAT 

            list_acc.forEach(e => {
              if (e.AC_GRP.substr(0, 3) == "VAT") {

                this.txt_AccCd_CR_VAT = e.NAME;
                this.txt_AccPk_CR_VAT = e.CODE;

              } else if (e.AC_GRP.substr(0, 3) == "EXP") {

                this.txt_AccPk_DR = e.CODE;
                this.txt_AccCd_DR = e.NAME;

              } else {

                this.txt_AccCd_CR_REV = e.NAME;
                this.txt_AccPk_CR_REV = e.CODE;
              }
            });
          }
          else {   // 1-ARD   2-REV    3-VAT

            list_acc.forEach(e => {
              if (e.AC_GRP.substr(0, 3) == "VAT") {

                this.txt_AccCd_CR_VAT = e.NAME;
                this.txt_AccPk_CR_VAT = e.CODE;

              } else if (e.AC_GRP.substr(0, 3) == "ARD") {

                this.txt_AccPk_DR = e.CODE;
                this.txt_AccCd_DR = e.NAME;

              } else {

                this.txt_AccCd_CR_REV = e.NAME;
                this.txt_AccPk_CR_REV = e.CODE;
              }
            });
          }
        }
      } else {
        this.transTypeList = [];
        this.txt_AccPk_DR = "";
        this.txt_AccCd_DR = "";
        this.txt_AccCd_CR_VAT = "";
        this.txt_AccPk_CR_VAT = "";
        this.txt_AccCd_CR_REV = "";
        this.txt_AccPk_CR_REV = "";
      }

    },
    async onChangeTrans() {
      let data_searh = 0;

      this.transTypeList.forEach(item => {
        if (item.CODE == this.lstTransType) {
          data_searh = item.PK;
        }
      });

      const dso_acc_list = {
        type: "list",
        selpro: "AC_SEL_ACCOUNT_LIST",
        para: [data_searh],
      };

      let list_acc = await this._dsoCall(dso_acc_list, "select", false);

      if (list_acc.length > 0) {
        if (this.lstVoucherIO == "I") {   // 1-EXP  2-APC  3-VAT 

          list_acc.forEach(e => {
            if (e.AC_GRP.substr(0, 3) == "VAT") {

              this.txt_AccCd_CR_VAT = e.NAME;
              this.txt_AccPk_CR_VAT = e.CODE;

            } else if (e.AC_GRP.substr(0, 3) == "EXP") {

              this.txt_AccPk_DR = e.CODE;
              this.txt_AccCd_DR = e.NAME;

            } else {

              this.txt_AccCd_CR_REV = e.NAME;
              this.txt_AccPk_CR_REV = e.CODE;
            }
          });
        }
        else {   // 1-ARD   2-REV    3-VAT

          list_acc.forEach(e => {
            if (e.AC_GRP.substr(0, 3) == "VAT") {

              this.txt_AccCd_CR_VAT = e.NAME;
              this.txt_AccPk_CR_VAT = e.CODE;

            } else if (e.AC_GRP.substr(0, 3) == "ARD") {

              this.txt_AccPk_DR = e.CODE;
              this.txt_AccCd_DR = e.NAME;

            } else {

              this.txt_AccCd_CR_REV = e.NAME;
              this.txt_AccPk_CR_REV = e.CODE;
            }
          });
        }
      } else {
        this.txt_AccPk_DR = "";
        this.txt_AccCd_DR = "";

        this.txt_AccCd_CR_REV = "";
        this.txt_AccPk_CR_REV = "";

        this.txt_AccCd_CR_VAT = "";
        this.txt_AccPk_CR_VAT = "";
      }
    },
    onFillALL() {
      console.log(this.$refs.grdAPInvoiceReview.getSelectedRows());
      for (let i = 0; i < this.$refs.grdAPInvoiceReview.getSelectedRows().length; i++) {

        this.$refs.grdAPInvoiceReview.setCellValue("TAC_ABACCTCODE_PK_DR_EXP", "", this.$refs.grdAPInvoiceReview.getSelectedRows()[i].PK);
        this.$refs.grdAPInvoiceReview.setCellValue("AC_CD_DR", "", this.$refs.grdAPInvoiceReview.getSelectedRows()[i].PK);

        this.$refs.grdAPInvoiceReview.setCellValue("TAC_ABACCTCODE_PK_CR_AP", "", this.$refs.grdAPInvoiceReview.getSelectedRows()[i].PK);
        this.$refs.grdAPInvoiceReview.setCellValue("AC_CD_CR_REV", "", this.$refs.grdAPInvoiceReview.getSelectedRows()[i].PK);

        this.$refs.grdAPInvoiceReview.setCellValue("TAC_ABACCTCODE_PK_DR_VAT", "", this.$refs.grdAPInvoiceReview.getSelectedRows()[i].PK);
        this.$refs.grdAPInvoiceReview.setCellValue("AC_CD_CR_VAT", "", this.$refs.grdAPInvoiceReview.getSelectedRows()[i].PK);

      }
    },
    onFillTransType() {
      console.log(this.$refs.grdAPInvoiceReview.getSelectedRows());
      for (let i = 0; i < this.$refs.grdAPInvoiceReview.getSelectedRows().length; i++) {
        this.$refs.grdAPInvoiceReview.setCellValue("TAC_ABACCTCODE_PK_DR_EXP", this.txt_AccPk_DR, this.$refs.grdAPInvoiceReview.getSelectedRows()[i].PK);
        this.$refs.grdAPInvoiceReview.setCellValue("AC_CD_DR", this.txt_AccCd_DR, this.$refs.grdAPInvoiceReview.getSelectedRows()[i].PK);
        this.$refs.grdAPInvoiceReview.setCellValue("TAC_ABACCTCODE_PK_CR_AP", this.txt_AccPk_CR_REV, this.$refs.grdAPInvoiceReview.getSelectedRows()[i].PK);
        this.$refs.grdAPInvoiceReview.setCellValue("AC_CD_CR_REV", this.txt_AccCd_CR_REV, this.$refs.grdAPInvoiceReview.getSelectedRows()[i].PK);
        this.$refs.grdAPInvoiceReview.setCellValue("TAC_ABACCTCODE_PK_DR_VAT", this.txt_AccPk_CR_VAT, this.$refs.grdAPInvoiceReview.getSelectedRows()[i].PK);
        this.$refs.grdAPInvoiceReview.setCellValue("AC_CD_CR_VAT", this.txt_AccCd_CR_VAT, this.$refs.grdAPInvoiceReview.getSelectedRows()[i].PK);
      }
    },
    onFillDR() {
      for (let i = 0; i < this.$refs.grdAPInvoiceReview.getSelectedRows().length; i++) {
        this.$refs.grdAPInvoiceReview.setCellValue("TAC_ABACCTCODE_PK_DR_EXP", this.txt_AccPk_DR, this.$refs.grdAPInvoiceReview.getSelectedRows()[i].PK);
        this.$refs.grdAPInvoiceReview.setCellValue("AC_CD_DR", this.txt_AccCd_DR, this.$refs.grdAPInvoiceReview.getSelectedRows()[i].PK);
      }
    },
    onFillREV() {
      for (let i = 0; i < this.$refs.grdAPInvoiceReview.getSelectedRows().length; i++) {
        this.$refs.grdAPInvoiceReview.setCellValue("TAC_ABACCTCODE_PK_CR_AP", this.txt_AccPk_CR_REV, this.$refs.grdAPInvoiceReview.getSelectedRows()[i].PK);
        this.$refs.grdAPInvoiceReview.setCellValue("AC_CD_CR_REV", this.txt_AccCd_CR_REV, this.$refs.grdAPInvoiceReview.getSelectedRows()[i].PK);
      }
    },
    onFillVAT() {
      for (let i = 0; i < this.$refs.grdAPInvoiceReview.getSelectedRows().length; i++) {
        this.$refs.grdAPInvoiceReview.setCellValue("TAC_ABACCTCODE_PK_DR_VAT", this.txt_AccPk_CR_VAT, this.$refs.grdAPInvoiceReview.getSelectedRows()[i].PK);
        this.$refs.grdAPInvoiceReview.setCellValue("AC_CD_CR_VAT", this.txt_AccCd_CR_VAT, this.$refs.grdAPInvoiceReview.getSelectedRows()[i].PK);
      }
    },
  },
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
