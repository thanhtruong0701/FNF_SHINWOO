<template>
<div>
    <GwGridLayout flat dense colsPerRow="1" containerHeight="auto" containerClass="py-1" @callBackHeight="parentHeight = $event">
        <div colspan="6" />
        <GwFlexBox colspan="6">
            <!-- action grid -->
            <v-spacer />
            <BaseButton icon_type="upload_mutiple" :btn_text="$t('push_matter')" :disabled="isProcessing" @onclick="onClick('PUSH_MATTER')" v-show="this.activeTab == 0" />
            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('SEARCH')" />
            <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClick('SAVE')" />
            <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClick('DELETE')" />
            <!-- process data -->
            <!-- <BaseButton
          icon_type="delete"
          :btn_text="$t('delete_all')"
          :disabled="isProcessing"
          @onclick="onClick('DELETE_ALL')"
        /> -->
            <BaseButton icon_type="update" :btn_text="$t('update_transation')" :disabled="isProcessing" @onclick="onClick('UPDATE_TRANS')" />
            <BaseButton icon_type="process" :btn_text="$t('process')" :disabled="isProcessing" @onclick="onClick('PROCESS')" />
            <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="isProcessing" @onclick="onClick('CANCEL')" />
        </GwFlexBox>
        <!-- Row 1 -->
        <BaseSelect colspan="3" :label="$t('company')" v-model="selCompany" :lstData="cboCompany" item-text="TEXT" item-value="PK" mandatory />
        <BaseSelect colspan="3" :label="$t('biz_place')" v-model="selBizPlace" :lstData="cboBizPlace" item-text="TEXT" item-value="PK" mandatory />
        <BaseDatePicker colspan="1" default :label="$t('sale_date_from')" v-model="from_date" />
        <BaseDatePicker colspan="1" default :label="$t('sale_date_to')" v-model="to_date" />

        <BaseSelect colspan="1" :label="$t('form_no')" v-model="selFormNo" :lstData="cboFormSerialNo" item-text="FORM_NO_NAME" item-value="FORM_NO_CODE" mandatory />
        <BaseSelect colspan="1" :label="$t('serial_no')" v-model="selSerialNo" :lstData="cboFormSerialNo" item-text="SERIAL_NO_NAME" item-value="SERIAL_NO_CODE" mandatory />
        <BaseSelect colspan="1" :label="$t('tax_rate')" v-model="selTaxRate" :lstData="cboTaxRate" item-text="NAME" item-value="CODE" />
        <BaseSelect colspan="1" :label="$t('process_YN')" v-model="selProcessYn" :lstData="cboselProcessYn" item-text="NAME" item-value="CODE"  mandatory />
        <!-- Row 2 -->
        <BaseInput colspan="2" :label="$t('partner')" @dblClick="_handleSelecPartner" v-model="txtParterName" readonly>
            <template v-slot:append>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="_handleSelecPartner">mdi-window-restore</v-icon>
                    </template>
                </v-tooltip>
                <!-- <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-icon v-on="on" :color="currentTheme" @click="_handleClearPartner">mdi-eraser</v-icon>
            </template>
          </v-tooltip> -->
            </template>
        </BaseInput>

        <BaseInput colspan="2" :label="$t('partner_tax_code')" @dblClick="_handleSelecPartner" v-model="txtParterTaxCode" readonly />
        <BaseInput colspan="2" :label="$t('partner_addr')" @dblClick="_handleSelecPartner" v-model="txtParterAddr" readonly />

        <BaseInput colspan="2" :label="$t('shop_code')" v-model="txtShopCode" />
        <BaseInput colspan="2" :label="$t('post_no')" v-model="txtPosNo" />
        <BaseInput colspan="2" :label="$t('bill_no')" v-model="txtBillNo" />
    </GwGridLayout>

    <!-- Table -->
    <v-row dense>
        <v-col cols="12">
            <BaseTabs @tabchanged="_handleChangeTab" ref="tabs">
                <BaseTab :name="$t('bill')" eager tabname="tabBill" tabid="0">
                    <v-row dense class="pa-1">
                        <v-col cols="12">
                            <BaseGridView ref="grdBill" selectionmode="checkbox" :header="grdHeadBill" sel_procedure="AC_SEL_6060201_SALE_BILL" :filter_paras="[
                    this.selCompany, this.selBizPlace,
                    this.from_date,  this.to_date, this.txtShopCode,
                    this.txtPosNo, this.txtBillNo, this.selFormNo,
                    this.selSerialNo, this.selTaxRate, this.selProcessYn,
                  ]" upd_procedure="AC_UPD_6060201_SALE_BILL" :update_paras="[
                    'TCO_COMPANY_PK', 'TCO_BUSPLACE_PK', 'SALE_DATE', 'SHOP_CD',
                    'POS_NO', 'BILL_NO', 'FORM_NO', 'SERIAL_NO', 'TAX_RATE',
                    'PARTNER_ID', 'PARTNER_NAME', 'PARTNER_TAX', 'PARTNER_ADD',
                  ]" :max_height="limitHeight" @cellDblClick="onRowDblClickGrdBill" @setDataSource="afterSearchGrid" :labelInfo="grdDLabelInfo" />
                        </v-col>
                    </v-row>
                </BaseTab>
                <BaseTab :name="$t('payment')" eager tabname="tabPayment" tabid="1">
                    <v-row dense class="pa-1">
                        <v-col cols="12">
                            <BaseGridView ref="grdDataPayment" :header="grdHeadPayment" sel_procedure="AC_SEL_6060201_SALE_PAYMENT" :filter_paras="[this.from_date, this.to_date, this.txtShopCode, this.txtPosNo, this.txtBillNo]" :max_height="limitHeight" @cellDblClick="onRowDblClickGrdBill" />
                        </v-col>
                    </v-row>
                </BaseTab>
                <BaseTab :name="$t('product')" eager tabname="tabProduct" tabid="2">
                    <v-row dense class="pa-1">
                        <v-col cols="12">
                            <BaseGridView ref="grdDataProduct" :header="grdHeadProduct" sel_procedure="AC_SEL_6060201_SALE_PRODUCT" :filter_paras="[this.from_date, this.to_date,this.txtDate, this.txtShopCode, this.txtPosNo, this.txtBillNo, this.txtCase]" :max_height="limitHeight" />
                        </v-col>
                    </v-row>
                </BaseTab>
            </BaseTabs>
        </v-col>
    </v-row>
    <partner-dialog ref="partnerlstDialog" @callBackData="mappingPartnerlst" :AcntType="true" :companyPK="selCompany"></partner-dialog>
</div>
</template>

<script>
import moment from "moment";
import partnerDialog from "@/components/dialog/PartnerDialog";
export default {
    layout: "default",
    middleware: "user",
    components: {
        partnerDialog,
    },
    data: () => ({
        from_date: null,
        to_date: null,

        txtShopCode: null,
        txtPosNo: null,
        txtBillNo: null,
        txtDate: null,

        txtParterName: null,
        txtParterCode: null,
        txtParterTaxCode: null,
        txtParterAddr: null,

        selCompany: null,
        cboCompany: [],
        selBizPlace: null,
        cboBizPlace: [],
        selFormNo: null,
        cboFormSerialNo: [],
        selSerialNo: null,
        selProcessYn: "N",
        selTaxRate: null,
        cboTaxRate: [],
        txtCase: "",
        activeTab: 0,
        cboselProcessYn: [],
        TOTAL_CONVERT_SLIP: 0,
        grdDLabelInfo: {
            Color: "",
            Class: "",
            Label: ""
        },
    }),
    async created() {
        console.clear();
        this.getCompany();
    },
    mounted() {},
    watch: {
        async selCompany(val) {
            if (val) {
                this.getListCodes(val);
            }
        },
    },
    computed: {
        user() {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight * 0.7;
        },
        grdHeadBill() {
            let grdHeadBill = [{
                    dataField: "TCO_COMPANY_PK",
                    caption: this.$t("Company"),
                    width: "150",
                    lookup: {
                        displayExpr: "TEXT",
                        valueExpr: "PK",
                        dataSource: this.cboCompany,
                    },
                    allowEditing: true,
                },
                {
                    dataField: "SALE_DATE",
                    caption: this.$t("sale_date"),
                    allowEditing: false,
                    width: 100,
                    dataType: "date",
                },
                {
                    dataField: "SHOP_CD",
                    caption: this.$t("shop_cd"),
                    allowEditing: false,
                    width: 100,
                },
                {
                    dataField: "POS_NO",
                    caption: this.$t("pos_no"),
                    allowEditing: false,
                    width: 100,
                    alignment: "right",
                },
                {
                    dataField: "BILL_NO",
                    caption: this.$t("bill_no"),
                    allowEditing: false,
                    width: 100,
                    alignment: "right",
                },
                {
                    dataField: "SHOP_NM",
                    caption: this.$t("shop_nm"),
                    allowEditing: false,
                    width: 150,
                },
                {
                    dataField: "TIME_HH",
                    caption: this.$t("time_hh"),
                    allowEditing: false,
                    //   width: 50,
                    alignment: "right",
                },
                {
                    dataField: "TOT_SALE_AMT",
                    caption: this.$t("tot_sale_amt"),
                    allowEditing: false,
                    width: 150,
                    formatFloat: 0,
                    dataType: "number",
                },
                {
                    dataField: "TOT_DC_AMT",
                    caption: this.$t("tot_dc_amt"),
                    allowEditing: false,
                    width: 150,
                    formatFloat: 0,
                    dataType: "number",
                },
                {
                    dataField: "DCM_SALE_AMT",
                    caption: this.$t("dcm_sale_amt"),
                    allowEditing: false,
                    width: 150,
                    formatFloat: 0,
                    dataType: "number",
                },
                {
                    dataField: "CASH_AMT",
                    caption: this.$t("cash_amt"),
                    allowEditing: false,
                    width: 150,
                    formatFloat: 0,
                    dataType: "number",
                },
                {
                    dataField: "CRD_CARD_AMT",
                    caption: this.$t("crd_card_amt"),
                    allowEditing: false,
                    width: 150,
                    formatFloat: 0,
                    dataType: "number",
                },
                {
                    dataField: "ETC_AMT",
                    caption: this.$t("etc_amt"),
                    allowEditing: false,
                    width: 150,
                    formatFloat: 0,
                    dataType: "number",
                },
                {
                    dataField: "VAT_AMT",
                    caption: this.$t("vat_amt"),
                    allowEditing: false,
                    width: 150,
                    formatFloat: 0,
                    dataType: "number",
                },
                {
                    dataField: "VAT_SALE_AMT",
                    caption: this.$t("vat_sale_amt"),
                    allowEditing: false,
                    width: 150,
                    formatFloat: 0,
                    dataType: "number",
                },
                {
                    dataField: "DC_GEN_AMT",
                    caption: this.$t("dc_gen_amt"),
                    allowEditing: false,
                    width: 150,
                    formatFloat: 0,
                    dataType: "number",
                },
                {
                    dataField: "DC_SVC_AMT",
                    caption: this.$t("dc_svc_amt"),
                    allowEditing: false,
                    width: 150,
                    formatFloat: 0,
                    dataType: "number",
                },
                {
                    dataField: "DC_CST_AMT",
                    caption: this.$t("dc_cst_amt"),
                    allowEditing: false,
                    width: 150,
                    formatFloat: 0,
                    dataType: "number",
                },
                {
                    dataField: "SALE_YN",
                    caption: this.$t("sale_yn"),
                    allowEditing: false,
                    width: 100,
                },
                {
                    dataField: "ORG_BILL_NO",
                    caption: this.$t("org_bill_no"),
                    allowEditing: false,
                    width: 200,
                },
                {
                    dataField: "DLV_ORDER_FG",
                    caption: this.$t("dlv_order_fg"),
                    allowEditing: false,
                    width: 150,
                },
                {
                    dataField: "SEND_DATE",
                    caption: this.$t("send_date"),
                    allowEditing: false,
                    width: 150,
                    dataType: "date",
                },
                // {
                //   dataField: "PARTNER_ID",
                //   caption: this.$t("partner_id"),
                //   width: "150",
                //   allowEditing: false,
                // },
                {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("partner_name"),
                    width: "150",
                    allowEditing: false,
                },
                {
                    dataField: "PARTNER_TAX",
                    caption: this.$t("partner_tax"),
                    width: "150",
                    allowEditing: false,
                },
                {
                    dataField: "PARTNER_ADD",
                    caption: this.$t("partner_add"),
                    width: "150",
                    allowEditing: false,
                },

                {
                    dataField: "FORM_NO",
                    caption: this.$t("form_no"),

                    lookup: {
                        displayExpr: "FORM_NO_NAME",
                        valueExpr: "FORM_NO_CODE",
                        dataSource: this.cboFormSerialNo,
                    },
                    allowEditing: true,
                },
                {
                    dataField: "SERIAL_NO",
                    caption: this.$t("serial_no"),

                    lookup: {
                        displayExpr: "SERIAL_NO_NAME",
                        valueExpr: "SERIAL_NO_CODE",
                        dataSource: this.cboFormSerialNo,
                    },
                    allowEditing: true,
                },
                {
                    dataField: "TAX_RATE",
                    caption: this.$t("tax_rate"),

                    lookup: {
                        displayExpr: "NAME",
                        valueExpr: "CODE",
                        dataSource: this.cboTaxRate,
                    },
                    allowEditing: true,
                },
            ];
            return grdHeadBill;
        },
        grdHeadProduct() {
            let grdHead = [{
                    dataField: "SALE_DATE",
                    caption: this.$t("sale_date"),
                    allowEditing: false,
                    width: 100,
                    dataType: "date",
                },
                {
                    dataField: "SHOP_CD",
                    caption: this.$t("shop_cd"),
                    allowEditing: false,
                    width: 100,
                },
                {
                    dataField: "POS_NO",
                    caption: this.$t("pos_no"),
                    allowEditing: false,
                    width: 100,
                    alignment: "right",
                },
                {
                    dataField: "BILL_NO",
                    caption: this.$t("bill_no"),
                    allowEditing: false,
                    width: 100,
                    alignment: "right",
                },
                {
                    dataField: "DTL_NO",
                    caption: this.$t("dtl_no"),
                    allowEditing: false,
                    width: 100,
                    alignment: "right",
                },
                {
                    dataField: "SHOP_NM",
                    caption: this.$t("shop_nm"),
                    allowEditing: false,
                    width: 150,
                },
                {
                    dataField: "TIME_HH",
                    caption: this.$t("time_hh"),
                    allowEditing: false,
                    alignment: "right",
                },
                {
                    dataField: "LCLS_NM",
                    caption: this.$t("lcls_nm"),
                    allowEditing: false,
                    width: 150,
                },
                {
                    dataField: "MCLS_NM",
                    caption: this.$t("mcls_nm"),
                    allowEditing: false,
                    width: 150,
                },
                {
                    dataField: "SCLS_NM",
                    caption: this.$t("scls_nm"),
                    allowEditing: false,
                    width: 150,
                },
                {
                    dataField: "SET_DIV",
                    caption: this.$t("set_div"),
                    allowEditing: false,
                    width: 150,
                },
                {
                    dataField: "SET_PROD_NM",
                    caption: this.$t("set_prod_nm"),
                    allowEditing: false,
                    width: 150,
                },
                {
                    dataField: "P_PROD_CD",
                    caption: this.$t("p_prod_cd"),
                    allowEditing: false,
                    width: 100,
                },
                {
                    dataField: "P_DTL_NO",
                    caption: this.$t("p_dtl_no"),
                    allowEditing: false,
                    width: 100,
                },
                {
                    dataField: "PROD_CD",
                    caption: this.$t("prod_cd"),
                    allowEditing: false,
                    width: 100,
                },
                {
                    dataField: "PROD_NM",
                    caption: this.$t("prod_nm"),
                    allowEditing: false,
                    width: 150,
                },
                {
                    dataField: "SALE_QTY",
                    caption: this.$t("sale_qty"),
                    allowEditing: false,
                    width: 100,
                    formatFloat: 0,
                    dataType: "number",
                },
                {
                    dataField: "SALE_PRC",
                    caption: this.$t("sale_prc"),
                    allowEditing: false,
                    width: 100,
                    formatFloat: 0,
                    dataType: "number",
                },
                {
                    dataField: "DC_AMT",
                    caption: this.$t("dc_amt"),
                    allowEditing: false,
                    width: 100,
                    formatFloat: 0,
                    dataType: "number",
                },
                {
                    dataField: "DCM_SALE_AMT",
                    caption: this.$t("dcm_sale_amt"),
                    allowEditing: false,
                    //   width: 100,
                    formatFloat: 0,
                    dataType: "number",
                },
                {
                    dataField: "VAT_AMT",
                    caption: this.$t("vat_amt"),
                    allowEditing: false,
                    width: 100,
                    formatFloat: 0,
                    dataType: "number",
                },
                {
                    dataField: "NET_AMT",
                    caption: this.$t("net_amt"),
                    allowEditing: false,
                    width: 100,
                    formatFloat: 0,
                    dataType: "number",
                },
                {
                    dataField: "DC_GEN_AMT",
                    caption: this.$t("dc_gen_amt"),
                    allowEditing: false,
                    width: 100,
                    formatFloat: 0,
                    dataType: "number",
                },
                {
                    dataField: "DC_SVC_AMT",
                    caption: this.$t("dc_svc_amt"),
                    allowEditing: false,
                    width: 100,
                    formatFloat: 0,
                    dataType: "number",
                },
                {
                    dataField: "DC_CST_AMT",
                    caption: this.$t("dc_cst_amt"),
                    allowEditing: false,
                    width: 100,
                    formatFloat: 0,
                    dataType: "number",
                },

                {
                    dataField: "SEND_DATE",
                    caption: this.$t("send_date"),
                    allowEditing: false,
                    width: 150,
                    dataType: "date",
                },
            ];
            return grdHead;
        },
        grdHeadPayment() {
            let grdHead = [{
                    dataField: "SALE_DATE",
                    caption: this.$t("sale_date"),
                    allowEditing: false,
                    width: 100,
                    dataType: "date",
                },
                {
                    dataField: "SHOP_CD",
                    caption: this.$t("shop_cd"),
                    allowEditing: false,
                    width: 100,
                },
                {
                    dataField: "POS_NO",
                    caption: this.$t("pos_no"),
                    allowEditing: false,
                    width: 100,
                    alignment: "right",
                },
                {
                    dataField: "BILL_NO",
                    caption: this.$t("bill_no"),
                    allowEditing: false,
                    width: 100,
                    alignment: "right",
                },
                {
                    dataField: "PAYMENT_NO",
                    caption: this.$t("payment_no"),
                    allowEditing: false,
                    width: 100,
                    alignment: "right",
                },
                {
                    dataField: "SALE_YN",
                    caption: this.$t("sale_yn"),
                    allowEditing: false,
                    width: 100,
                },
                {
                    dataField: "APPR_DATE",
                    caption: this.$t("appr_date"),
                    allowEditing: false,
                    width: 100,
                    dataType: "date",
                },
                {
                    dataField: "APPR_TIME",
                    caption: this.$t("appr_time"),
                    allowEditing: false,
                    width: 100,
                    dataType: "time",
                },
                {
                    dataField: "PUR_CRDCP_NM",
                    caption: this.$t("pur_crdcp_nm"),
                    allowEditing: false,
                    width: 200,
                },
                {
                    dataField: "APPR_AMT",
                    caption: this.$t("appr_amt"),
                    allowEditing: false,
                    width: 100,
                    formatFloat: 0,
                    dataType: "number",
                },
                {
                    dataField: "VAT_AMT",
                    caption: this.$t("vat_amt"),
                    allowEditing: false,
                    width: 100,
                    formatFloat: 0,
                    dataType: "number",
                },
                {
                    dataField: "PAYMENT_FG",
                    caption: this.$t("payment_fg"),
                    allowEditing: false,
                    width: 100,
                },
                {
                    dataField: "SEND_DATE",
                    caption: this.$t("send_date"),
                    allowEditing: false,
                    width: 150,
                    dataType: "date",
                },
            ];
            return grdHead;
        },
    },
    methods: {
        async getCompany() {
            const result = await this._getCompanyByUser(this.user.PK);
            if (result) {
                this.cboCompany = result;
                this.selCompany = this.cboCompany[0].PK;
            }
        },
        async getListCodes(p_tco_company_pk) {
            const dso_bizplace_list = {
                type: "list",
                selpro: "SYS_SEL_BIZ_PLACE_V2",
                para: [p_tco_company_pk, this.user.PK],
            };
            this.cboBizPlace = await this._dsoCall(dso_bizplace_list, "select", false);
            if (this.cboBizPlace.length > 0) {
                this.selBizPlace = this.cboBizPlace[0].PK;
            }

            const dso_cboFormSerialNo = {
                type: "list",
                selpro: "AC_FORM_NO_SERIAL_NO_MAPPING",
                para: [p_tco_company_pk, this.selBizPlace],
            };
            this.cboFormSerialNo = await this._dsoCall(dso_cboFormSerialNo, "select", false);

            if (this.cboFormSerialNo.length > 0) {
                this.selSerialNo = this.cboFormSerialNo[0].SERIAL_NO_CODE;
                this.selFormNo = this.cboFormSerialNo[0].FORM_NO_CODE;
            }

            const dso_vatrate_list = {
                type: "list",
                selpro: "AC_GET_VAT_EI",
                para: [p_tco_company_pk, "ACCR0110"],
            };
            this.cboTaxRate = await this._dsoCall(dso_vatrate_list, "select", false);
            if (this.cboTaxRate.length) {
                this.selTaxRate = this.cboTaxRate[0].CODE; //this.vatTaxList[0].PK
            }

            const commoncode = await this._getCommonCode3(["ACJS0320", "ACJS0310"], this.lstCompany);

            commoncode[0].forEach((item) => {
                if (item.NUM1 == "6060201") {
                    this.cboTemplate.push(item);
                }
            });

            this.cboselProcessYn = commoncode[1];
        },

        mappingPartnerlst(item) {
            // this.txtBuspartnerPK = item.PK;
            // this.txtBuspartnerID = item.PARTNER_ID;
            this.txtParterName = item.PARTNER_ID + " - " + item.PARTNER_NAME;
            this.txtParterTaxCode = item.TAX_CODE;
            this.txtParterAddr = item.ADDR1;

            // console.log(item);

            let arrSetValData = [{
                    datafield: "PARTNER_PK",
                    value: item.PK,
                },
                {
                    datafield: "PARTNER_NAME",
                    value: item.PARTNER_NAME,
                },
                {
                    datafield: "PARTNER_TAX",
                    value: item.TAX_CODE,
                },
                {
                    datafield: "PARTNER_ADD",
                    value: item.ADDR1,
                },
            ];

            this.$refs.grdBill.setArrCellSelected(arrSetValData);
        },

        async onClick(_type, _obj = "") {
            this._actionClick = _type;
            switch (_type) {
                case "SEARCH":
                    this.activeTab = this.$refs.tabs.getActiveTabIndex();
                    if (this.activeTab == 0) {
                        this.$refs.grdBill.loadData();
                    } else if (this.activeTab == 1) {
                        this.$refs.grdDataPayment.loadData();

                    } else if (this.activeTab == 2) {
                        this.txtCase = "TAB";
                        this.$refs.grdDataProduct.loadData();
                    }
                    break;
                case "SAVE":
                    this.$refs.grdBill.saveData();
                    break;
                case "DELETE":
                    this.$refs.grdBill.deleteRows();

                    break;
                case "PUSH_MATTER":
                    let arrSetValData = [{
                            datafield: "TCO_COMPANY_PK",
                            value: this.selCompany,
                        },
                        {
                            datafield: "TCO_BUSPLACE_PK",
                            value: this.selBizPlace,
                        },
                        {
                            datafield: "FORM_NO",
                            value: this.selFormNo,
                        },
                        {
                            datafield: "SERIAL_NO",
                            value: this.selSerialNo,
                        },
                        {
                            datafield: "TAX_RATE",
                            value: this.selTaxRate,
                        },
                    ];
                    this.$refs.grdBill.setArrCellSelected(arrSetValData);
                    break;
                    // case "DELETE_ALL":
                    //    const dsoDeleteAll = {
                    //                 type: 'list',
                    //                 selpro: 'AC_PRO_6060201_DEL_ALL',
                    //                 para: [this.selCompany, this.dtTrans, this.selBizPlace, this.txtPL_CD, this.selFormNo, this.selSerialNo],
                    //       };
                    //    const rtnDeleteAll = await this._dsoCall(dsoDeleteAll, 'select', true);
                    //   break;
                case "UPDATE_TRANS":
                    const dsoUpdTrans = {
                        type: "list",
                        selpro: "AC_PRO_6060201_UPD_TRANS", //ac_pro_60110230v2_update
                        para: [
                            this.selCompany,
                            this.selBizPlace,
                            this.from_date,
                            this.to_date,
                            this.selFormNo,
                            this.selSerialNo,
                            this.selProcessYn,
                        ],
                    };
                    const rtnUpdTrans = await this._dsoCall(dsoUpdTrans, "select", true);

                    if (rtnUpdTrans && rtnUpdTrans[0] && rtnUpdTrans[0].STATUS == "000") {
                        await this.onClick("SEARCH");
                    }
                    break;
                case "PROCESS":
                    const dsoProcess = {
                        type: "list",
                        selpro: "AC_PRO_6060201_PROCESS", //ac_pro_60110230v2 AC_PRO_6060200_NODEJS
                        para: [
                            this.selCompany,
                            this.selBizPlace,
                            this.selFormNo,
                            this.selSerialNo,
                            this.from_date,
                            this.to_date,
                            this.selTaxRate,
                            this.user.THR_ABEMP_PK,
                            this.selProcessYn
                        ],
                    };
                    const rtnProcess = await this._dsoCall(dsoProcess, "select", true);
                    if (rtnProcess && rtnProcess[0] && rtnProcess[0].STATUS == "000") {
                        await this.onClick("SEARCH");
                    }
                    break;
                case "CANCEL":
                    const dsoCancel = {
                        type: "list",
                        selpro: "AC_PRO_6060201_CANCEL",
                        para: [this.selCompany,
                            this.selBizPlace,
                            this.selFormNo,
                            this.selSerialNo,
                            this.from_date,
                            this.to_date,
                            this.selTaxRate,
                            this.user.THR_ABEMP_PK,
                            this.selProcessYn
                        ],
                    };
                    const rtnCancel = await this._dsoCall(dsoCancel, "select", true);
                    if (rtnCancel && rtnCancel[0] && rtnCancel[0].STATUS == "000") {
                        await this.onClick("SEARCH");
                    }
                    break;
            }
        },

        onRowDblClickGrdBill({
            data
        }) {
            this.txtShopCode = data.SHOP_CD;
            this.txtPosNo = data.POS_NO;
            this.txtBillNo = data.BILL_NO;
            this.txtDate = moment(data.SALE_DATE).format("YYYYMMDD");
            this.txtCase = "DETAIL";

            if (!this.txtShopCode || !this.txtPosNo || !this.txtBillNo || !this.txtDate) {
                return;
            }

            this.$refs.tabs.changeTabsDynamically(2);

            setTimeout(() => {
                this.$refs.grdDataProduct.loadData();
            }, 500);
        },
        afterSearchGrid() {
            setTimeout(() => {
                let _grdDLabelInfo = {
                    Color: "",
                    Class: "",
                    Label: ""
                };
                if (this.$refs.grdBill != undefined) {
                    let grdData = this.$refs.grdBill.getRowData(0);
                    // console.log('[vng-154/dvg] > file: 6060201.vue:884 > afterSearchGrid > grdData:', grdData);

                    if (grdData && grdData.TOTAL_CONVERT_SLIP) {
                        this.TOTAL_CONVERT_SLIP = grdData.TOTAL_CONVERT_SLIP;
                        let grdLabel = this.$t('data_of_sale_date') + ' ' + `${this.from_date}` + ' to ' +
                            `${this.to_date}` + ' can process ' + `${this.TOTAL_CONVERT_SLIP}` + ' ' + this.$t('slip');
                        // console.log('[vng-154/dvg] > file: 6060201.vue:893 > afterSearchGrid > grdLabel:', grdLabel);
                        _grdDLabelInfo = {
                            Color: "blue",
                            Class: "text-body-2",
                            Label: grdLabel
                        };
                    }
                }
                this.grdDLabelInfo = _grdDLabelInfo;

            }, 1500);
        },
        _handleChangeTab(val) {
            this.activeTab = this.$refs.tabs.getActiveTabIndex();
            if (Number(val) == 0 || Number(val) == 1) {
                this.txtShopCode = "";
                this.txtPosNo = "";
                this.txtBillNo = "";
                this.txtDate = "";
            }
        },

        // _handleClearPartner() {},

        _handleSelecPartner() {
            this.$refs.partnerlstDialog.dialogIsShow = true;
        },
    },
};
</script>
