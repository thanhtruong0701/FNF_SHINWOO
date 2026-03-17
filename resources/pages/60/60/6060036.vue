<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
    <v-container fluid class="pa-0" v-resize="onResize">
        <v-row dense class="pt-1">
            <v-col v-show="showLeft" :cols="leftCols">
                <v-row dense>
                    <v-col cols="12">
                        <v-card>
                            <!--left value-->
                            <v-row dense class="pa-1">
                                <v-col cols="9">
                                    <BaseSelect :label="$t('company')" v-model="selectedCompany" :lstData="companyList"
                                        item-text="TEXT" item-value="PK"  />
                                </v-col>
                                <v-spacer />
                                <v-col cols="3">
                                    <div class='d-flex'>
                                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing"
                                            @onclick="leftSearch" />
                                    </div>
                                </v-col>
                            </v-row>
                            <v-row dense class='pl-1 pr-1'>
                                <v-col cols="12">
                                    <BaseSelect :label="$t('biz_place')" v-model="selectbizPlace"
                                        :lstData="bizPlaceListS" item-text="TEXT" item-value="PK" />
                                </v-col>
                            </v-row>
                            <v-row dense class='pl-1 pr-1'>
                                <v-col cols="4">
                                    <BaseDatePicker start :label="$t('from')" v-model="from_date" />
                                </v-col>
                                <v-col cols="4">
                                    <BaseDatePicker default :label="$t('to')" v-model="to_date" />
                                </v-col>
                                <v-col cols="4">
                                    <BaseInput :label="$t('seq')" v-model="txtSearchSeq" @keyPressEnter="leftSearch" />
                                </v-col>
                            </v-row>
                            <v-row dense class='pl-1 pr-1'>
                                <v-col cols="6">
                                    <BaseInput :label="$t('invoice_no')" v-model="txtSearchInvoiceNo"
                                        @keyPressEnter="leftSearch" />
                                </v-col>
                                <v-col cols="6">
                                    <BaseInput :label="$t('voucher_no')" v-model="txtSearchVoucherNo"
                                        @keyPressEnter="leftSearch" />
                                </v-col>
                            </v-row>
                            <v-row dense class='pl-1 pr-1'>
                                <v-col cols="4">
                                    <BaseSelect :label="$t('status')" v-model="selectedStatus" :lstData="statusList"
                                        item-text="NAME" item-value="CODE" />
                                </v-col>
                                <v-col cols="8">
                                    <BaseInput :label="$t('supplier')" v-model="txtSearchSuplier"
                                        @dblClick="openPartnerDialog('search_supplier')" />
                                </v-col>
                            </v-row>

                        </v-card>
                        <!--left table-->
                        <v-row dense class="pa-1">
                            <v-col cols="12">
                                <DataGridView ref="grdLeft" :header="grdLeftHeader"
                                    sel_procedure="ac_sel_6060036_mst_search" select_mode="Single" :filter_paras="[selectedCompany, from_date, to_date, selectedStatus, txtSearchSeq, txtSearchVoucherNo, txtSearchInvoiceNo, searchSuplierPK, selectbizPlace
                                    ]" :is_allow_paste="false" :max_height="limitHeight - 30"
                                    @cellClickData="onCellClickGridLeft" />
                            </v-col>
                        </v-row>
                    </v-col>
                </v-row>
            </v-col>
            <v-col class="pa-1" :cols="12 - leftCols">
                <v-row dense>
                    <v-col cols="12">
                        <v-form lazy-validation ref="entryForm" v-model="formIsValid">
                            <v-card>
                                <v-row dense class="pa-1">
                                    <BaseButton :icon_type="btnIconType" :disabled="isProcessing" btn_type='icon'
                                        @onclick="toggleLeft" />
                                    <v-spacer />
                                    <div class="d-flex">
                                        <BaseButton icon_type="add_new" :btn_text="$t('addnew')"
                                            :disabled="isProcessing" @onclick="onAddNew()" />
                                        <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing"
                                            @onclick="onSave()" />
                                        <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"
                                            @onclick="onDelete()" />
                                    </div>
                                </v-row>
                                <v-row dense class="pl-1 pr-1">
                                    <v-col cols="3">
                                        <BaseSelect :label="$t('company')" v-model="mstData.TCO_COMPANY_PK"
                                            :lstData="companyList" item-text="TEXT" item-value="PK" mandatory
                                            validate-on-blur :rules="validationRule.require" />
                                    </v-col>
                                    <v-col cols="2">
                                        <BaseSelect :label="$t('biz_place')" v-model="mstData.TCO_BUSPLACE_PK"
                                            :lstData="bizPlaceList" item-text="TEXT" item-value="PK" mandatory
                                            validate-on-blur :rules="validationRule.require" />
                                    </v-col>
                                    <v-col cols="2">
                                        <BaseSelect :label="$t('voucher_type')" v-model="mstData.VOUCHER_TYPE"
                                            :lstData="voucherList" item-text="NAME" item-value="CODE" mandatory />
                                    </v-col>
                                    <v-col cols="2">
                                        <BaseInput :label="$t('voucher_no')" :disabled="mstData.AUTO_YN == 'Y'"
                                            v-model="mstData.VOUCHERNO" mandatory />
                                    </v-col>
                                    <v-col cols="1">
                                        <BaseCheckbox v-model="mstData.AUTO_YN" :label="$t('auto')" true-value="Y"
                                            false-value="N" />
                                    </v-col>
                                    <v-col cols="2">
                                        <BaseSelect dense hide-details item-value="CODE" item-text="NAME"
                                            :label="$t('slip_status')" :lstData="statusList" v-model="mstData.TR_STATUS"
                                            :disabled="true"></BaseSelect>
                                    </v-col>
                                </v-row>
                                <v-row dense class="pl-1 pr-1">
                                    <v-col cols="1">
                                        <BaseDatePicker default :label="$t('trans_date')" v-model="mstData.TR_DATE"
                                            :rules="validationRule.require" mandatory :clearable="false" />
                                    </v-col>
                                    <v-col cols="1">
                                        <BaseSelect :label="$t('tr_ccy')" v-model="mstData.TR_CCY"
                                            :lstData="transCCYList" item-text="CODE" item-value="CODE" />
                                    </v-col>
                                    <v-col cols="1">
                                        <BaseInput :label="$t('tr_rate')" v-model="mstData.TR_RATE" mandatory />
                                    </v-col>
                                    <v-col cols="2">
                                        <BaseSelect :label="$t('form_no')" v-model="mstData.FORM_NO"
                                            :lstData="formNoList" item-text="FORM_NO_NAME" item-value="FORM_NO_CODE"  @change="onChangeFormNo"/>
                                    </v-col>
                                    <v-col cols="2">
                                        <BaseSelect :label="$t('serial_no')" v-model="mstData.SERIAL_NO"
                                            :lstData="serialNoList" item-text="SERIAL_NO_NAME"
                                            item-value="SERIAL_NO_CODE" mandatory />
                                    </v-col>
                                    <v-col cols="1">
                                        <BaseDatePicker :label="$t('invoice_dt')" v-model="mstData.INVOICE_DATE" />
                                    </v-col>
                                    <v-col cols="2">
                                        <BaseSelect :label="$t('inv_type')" v-model="mstData.INVOICE_TYPE"
                                            :lstData="invoiceTypeList" item-text="TEXT" item-value="PK" />
                                    </v-col>
                                    <v-col cols="2">
                                        <BaseInput :label="$t('inv_no')" v-model="mstData.INVOICE_NO" />
                                    </v-col>
                                </v-row>
                                <v-row dense class="pl-1 pr-1">
                                    <v-col cols="3">
                                        <BaseInput :label="$t('customer')" v-model="mstData.BUSPARTNER_NM"
                                            @dblClick="openPartnerDialog('supplier')" mandatory :clearable="false">
                                            <template v-slot:append>
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-icon v-on="on" :color="currentTheme"
                                                            @click="openPartnerDialog('supplier')">mdi-window-restore</v-icon>
                                                    </template>
                                                </v-tooltip>
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-icon v-on="on" :color="currentTheme"
                                                            @click="mstData.BUSPARTNER_NM = '', mstData.TCO_BUSPARTNER_PK = ''">mdi-eraser</v-icon>
                                                    </template>
                                                </v-tooltip>
                                            </template>
                                        </BaseInput>
                                    </v-col>
                                    <v-col cols="2">
                                        <BaseInput :label="$t('tax_code')" v-model="mstData.CUSTOMER_TAXCODE"
                                            mandatory />
                                    </v-col>
                                    <v-col cols="7">
                                        <BaseInput :label="$t('address')" v-model="mstData.ADDR1" />
                                    </v-col>
                                </v-row>
                                <v-row dense class="pl-1 pr-1">
                                    <v-col cols="6">
                                        <BaseInput :label="$t('ordering_no')" v-model="mstData.ATTR1" mandatory />
                                    </v-col>
                                    <v-col cols="6">
                                        <BaseInput :label="$t('remark')" v-model="mstData.E_REMARK" />
                                    </v-col>
                                </v-row>
                                <v-row dense class="pl-1 pr-1">
                                    <v-col cols="6">
                                        <BaseInput :label="$t('date')" v-model="mstData.ATTR2" />
                                    </v-col>
                                    <v-col cols="6">
                                        <BaseInput :label="$t('contract_no')" v-model="mstData.ATTR6" />
                                    </v-col>
                                </v-row>
                                <v-row dense class="pl-1 pr-1">
                                    <v-col cols="6">
                                        <BaseInput :label="$t('by')" v-model="mstData.ATTR3" />
                                    </v-col>
                                    <v-col cols="6">
                                        <BaseInput :label="$t('transportation')" v-model="mstData.ATTR7" mandatory />
                                    </v-col>
                                </v-row>
                                <v-row dense class="pl-1 pr-1">
                                    <v-col cols="6">
                                        <BaseInput :label="$t('for')" v-model="mstData.ATTR4" />
                                    </v-col>
                                    <v-col cols="6">
                                        <BaseInput :label="$t('stock_out_at')" v-model="mstData.ATTR8" mandatory />
                                    </v-col>
                                </v-row>
                                <v-row dense class="pl-1 pr-1">
                                    <v-col cols="6">
                                        <BaseInput :label="$t('transporter')" v-model="mstData.ATTR5" />
                                    </v-col>
                                    <v-col cols="6">
                                        <BaseInput :label="$t('stock_in_at')" v-model="mstData.ATTR9" mandatory />
                                    </v-col>
                                </v-row>
                                <v-row dense class="pl-1 pr-1">
                                    <v-col cols="2">
                                        <BaseSelect :label="$t('E_STATUS')" v-model="mstData.E_STATUS"
                                            :lstData="eiStatusList" item-text="NAME" item-value="CODE" />
                                    </v-col>
                                    <v-col cols="2">
                                        <v-select dense hide-details item-value="CODE" item-text="NAME"
                                            :label="$t('invoice_desc')" :items="invoiceDescList"
                                            v-model="mstData.INVOICE_DESC"></v-select>
                                    </v-col>
                                    <v-col cols="2">
                                        <BaseInput :label="$t('')" v-model="mstData.INVOICE_DESC_2" />
                                    </v-col>
                                    <v-col cols="2">
                                        <BaseSelect :label="$t('inv_form_sysbol')" v-model="mstData.INVOICE_FORM_SYMBOL"
                                            :lstData="typeInvoiceList" item-text="NAME" item-value="CODE" />
                                    </v-col>
                                    <v-col cols="3">
                                        <BaseInput :label="$t('person')" v-model="mstData.PERSION_NM" disabled />
                                    </v-col>
                                </v-row>
                            </v-card>
                        </v-form>
                    </v-col>
                </v-row>
                <v-row dense>
                    <v-col cols="2">
                        <v-btn-toggle v-model="tabs" mandatory active-class="blue white--text" dense>
                            <v-btn dense>
                                {{ $t("item info") }}
                            </v-btn>
                        </v-btn-toggle>
                    </v-col>
                    <v-col cols="1">
                        <BaseInput :label="$t('qty')" v-model="txt_qty" number precision="2" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('trans_amt')" v-model="txt_total_trans" number precision="2" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('book_amt')" v-model="txt_total_books" number />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('data_source')" v-model="lstGetData" :lstData="getDataList"
                            item-value="PK" item-text="TEXT" />
                    </v-col>
                    <v-col cols="3">
                        <div class="d-flex">
                            <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="isProcessing"
                                @onclick="onAddNewD()" />
                            <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing"
                                @onclick="onSaveD()" />
                            <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"
                                @onclick="onDeleteD()" />
                        </div>
                    </v-col>
                </v-row>
                <v-row dense>
                    <v-col cols="12">
                        <DataGridView ref="grdItem" :header="grdItemHeader" sel_procedure="AC_SEL_6060036_ITEM_NOCACHE"
                            upd_procedure="AC_UPD_6060036_ITEM" select_mode="Single" :update_paras="[
                                'PK',
                                'TAC_DN_STOCK_PK',
                                'TCO_ITEM_PK',
                                'NO',
                                'ITEM_CODE',
                                'ITEM_NAME',
                                'ITEM_UOM',
                                'QTY',
                                'U_PRICE',
                                'TR_AMT',
                                'ATT01',
                                'ATT02',
                                'ATT03',
                                'ATT04',
                                'ATT05',
                                'SEQ',
                                'SEQ_DIS',
                            ]" :filter_paras="[this.mstData.PK]" :is_allow_paste="false" :max_height="limitHeight * 0.4"
                            @openpopup="cellDblClickItem" @setDataSource="afterData" @cellDblClick="cellDblClickItem" />
                    </v-col>
                </v-row>
            </v-col>
        </v-row>
        <!-- <partner-dialog ref="partnerDialog" @callBackData="mappingPartner"></partner-dialog> -->
        <partner-dialog ref="partnerDialog" @callBackData="mappingPartner" :EiType="EiType"
            :companyPK="this.selectedCompany" :bizPlace="this.mstData.TCO_BUSPLACE_PK"></partner-dialog>
        <confirm-dialog ref="refConfirmDialog" @onConfirm="confirmMaster"></confirm-dialog>
        <dynamic-dialog ref="refDynamicDialog" :companyPK="mstData.TCO_COMPANY_PK" :header="dynamicHeader"
            :listLabel="listLabel" :listData="listData" :codeLabel="codeLabel" :nameLabel="nameLabel"
            :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch"
            :multiSelectMode="multiSelectMode" @returnData="callBackDynamicDialog"></dynamic-dialog>
        <get-data-so-dialog ref="getDataTODialog" @callBackData="callBackDynamicDialog"></get-data-so-dialog>
        <get-data-o-dialog ref="getDataODialog" @callBackData="callBackDynamicDialog"
            :customer="{ PK: txtCustomer_PK, NAME: txtCustomer_CD }"></get-data-o-dialog>
    </v-container>
</template>
<script>
import GetDataODialog from "@/components/dialog/GetDataODialog";
import GetDataTODialog from "@/components/dialog/GetDataTODialog";
export default {
    layout: "default",
    middleware: "user",
    components: {
        DataGridView: () => import("@/components/control/DataGridView"),
        ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
        DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
        CostCenterDialog: () => import("@/components/dialog/CostCenterDialog"),
        accountDialog: () => import("@/components/dialog/AccountDialog"),
        partnerDialog: () => import("@/components/dialog/PartnerEiDialog"),
        transactionTypeDialog: () => import("@/components/dialog/TransactionTypeDialog"),
        datePicker: () => import("@/components/control/DatePicker"),
        AlertDialog: () => import("@/components/dialog/AlertDialog"),
        'get-data-o-dialog': GetDataODialog,
        'get-data-so-dialog': GetDataTODialog,
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog")
    },
    data: () => ({
        //search left cols
        showLeft: true,
        leftCols: 3,
        selectedCompany: 0,
        companyList: [],
        selectbizPlace: "",
        bizPlaceListS: [],
        from_date: "",
        to_date: "",
        txtSearchSeq: "",
        txtSearchInvoiceNo: "",
        txtSearchVoucherNo: "",
        selectedStatus: "1",
        statusList: [],
        txtSearchSuplier: "",
        searchSuplierPK: "",
        EiType: true,
        formIsValid: undefined,
        //right cols 
        btnIconType: "skip_prev",
        mstData: {
            _rowstatus: "i",
                PK: "",
                P_TAC_CRCA_PK: "",
                TCO_COMPANY_PK: 0,
                VOUCHER_TYPE: "",
                AUTO_YN: "",
                TR_DATE: "",
                VOUCHERNO: "",
                PERSION_PK: "",
                PERSION_ID: "",
                PERSION_NM: "",
                TCO_BUSPARTNER_PK: "",
                BUSPARTNER_ID: "",
                BUSPARTNER_NM: "",
                FORM_NO: "",
                SERIAL_NO: "",
                ADDR1: "",
                INVOICE_DATE: "",
                INVOICE_NO: "",
                CUSTOMER_TAXCODE: "",
                TR_CCY: "",
                TR_RATE: "",
                INVOICE_TYPE: "",
                E_STATUS: "",
                E_REMARK: "",
                ATTR1: "",
                ATTR2: "",
                ATTR3: "",
                ATTR4: "",
                ATTR5: "",
                ATTR6: "",
                ATTR7: "",
                ATTR8: "",
                ATTR9: "",
                ADDR2: "",
                ADDR3: "",
                INVOICE_DESC: "",
                INVOICE_DESC_2: "",
                TR_STATUS: "",
                TCO_BUSPLACE_PK: 0,
                INVOICE_FORM_SYMBOL: "",
                TEI_CUSTOMER_PK: ""
        },
        bizPlaceList: [],
        voucherList: [],
        eiStatusList: [],
        _getAutoYn: "N",
        txtBookCCY: "",
        transCCYList: [],
        formNoList: [],
        invoiceTypeList: [],
        serialNoList: [],
        outWHList: [],
        inWHList: [],
        typeInvoiceList: [],
        invoiceDescList: [],
        tabs: 0,
        lstGetData: 'ED',
        getDataList: [],
        txt_total_trans: "0",
        txt_total_books: "0",
        txt_qty: "0",
        txtTrExRate: "",
        txtBookExRate: "",
        moreParas: null,
        autoSearch: false,
        dynamicHeader: [],
        listLabel: "",
        listData: [],
        codeLabel: "",
        nameLabel: "",
        dialogTitle: "",
        procedure: "",
        multiSelectMode: true,
        //Add new popup Customer
        txtCustomer_PK: '',
        txtCustomer_CD: '',
        listNature: [],
        listUOM: [],
        slipStatusList: [],
        searchPartnerType: true,
    }),

    watch: {
        async selectedCompany(val)
        {
             this.bizPlaceListS = [];
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_v2',
                para: [val , this.user.PK]
            }
            this.bizPlaceListS = await this._dsoCall(dso_bizplace_list, 'select', false, 'acntStyle')
            if (this.bizPlaceListS.length > 0) {
                this.selectbizPlace = this.bizPlaceListS[0].PK;
            }

            this.mstData.TCO_COMPANY_PK = val;
        },

        async "mstData.TCO_COMPANY_PK"(val) {
            this.getBizPlaceList();
        },

        "mstData.TCO_BUSPLACE_PK"(val) {
            this.getFormNo();
            this.getSerialNo();
        },

        async "mstData.TR_DATE"(val) {
            if (val) {
                this.exchangeRateList = await this._getExChangRateList(
                    this.mstData.TCO_COMPANY_PK,
                    this.mstData.TR_DATE
                );
            }
        },

        "mstData.SERIAL_NO"(val) {
            if (val) {
                this.mstData.SERIAL_NO = val.trim().toUpperCase();
            }
        },

        "mstData.VOUCHER_NO"(val) {
            if (val) {
                this.mstData.VOUCHER_NO = val.trim().toUpperCase();
            }
        },

        async "mstData.TR_CCY"(val) {
            if (this.leftclick == false) {
                this.txtTrExRate = await this._getExchangeRate(
                    this.mstData.TR_DATE,
                    this.mstData.TCO_COMPANY_PK,
                    val
                );
                this.OnTrCcyAmount();
            }
        },
        "mstData.AUTO_YN"(val) {
            if (val == "Y") {
                if (this.mstData.AUTO_YN == "N") {
                    this.mstData.VOUCHER_NO = "";
                }
            }
        },
       
    },
    async created() {
        this.initBody();
        this.initPara();
        this.initMasterData();
        this.getCommonCodeDN();
    },


    computed: {
        limitHeight() {
            return this.windowHeight - 300;
        },
        limitHeightLeft() {
            return this.limitHeight;
        },
        limitHeightRight() {
            return this.limitHeight * 0.6 + 20;
        },
        user() {
            return this.$store.getters["auth/user"];
        },
        grdLeftHeader() {
            self = this;
            const head1 = [
                {
                    dataField: "VOUCHER_NO",
                    caption: this.$t("voucher_no"),
                    width: "auto",
                    allowEditing: false,
                },
                {
                    dataField: "TAC_HGTRH_PK",
                    caption: this.$t("seq"),
                    width: "auto",
                    allowEditing: false,
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t("tr_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                    width: "auto",
                    allowEditing: false,
                },
                {
                    dataField: "INVOICE_NO",
                    caption: this.$t("invoice_no"),
                    width: "auto",
                    allowEditing: false,
                },
                {
                    dataField: "TOT_NET_BK_AMT",
                    caption: this.$t("net_books_amt"),
                    width: "auto",
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 0,
                },
                {
                    dataField: "TOT_NET_TR_AMT",
                    caption: this.$t("calc_tax_net_vat"),
                    width: "auto",
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 0,
                },
                {
                    dataField: "TOT_VAT_TR_AMT",
                    caption: this.$t("tax_vat_amt"),
                    width: "auto",
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,
                }
            ];
            return head1;
        },
        //GRID ITEM

        grdItemHeader() {
            const head1 = [{
                dataField: "NO",
                caption: this.$t("no"),
                allowEditing: true,
            },
            {
                dataField: "ITEM_CODE",
                caption: this.$t("item_code"),
                cellTemplate: "popup",
            },
            {
                dataField: "ITEM_NAME",
                caption: this.$t("item_name"),
                cellTemplate: "popup",
            },
            {
                dataField: "ITEM_UOM",
                caption: this.$t("unit"),
                lookup: {
                    displayExpr: "NAME",
                    valueExpr: "NAME",
                    dataSource: this.listUOM
                },
                cssClass: "cell-align-center",
            },
            {
                dataField: "U_PRICE",
                caption: this.$t("unit_price"),
                dataType: 'number',
                formatFloat: 2,
                setCellValue: function (newData, value, currentRowData) {
                    newData.U_PRICE = value;
                    newData.TR_AMT =
                        Number(currentRowData.QTY) * Number(newData.U_PRICE);

                },
            },
            {
                dataField: "QTY",
                caption: this.$t("qty"),
                dataType: 'number',
                formatFloat: 2,
                setCellValue: function (newData, value, currentRowData) {
                    newData.QTY = value;
                    newData.TR_AMT =
                        Number(newData.QTY) * Number(currentRowData.U_PRICE);
                    console.log(newData.QTY);
                    console.log(currentRowData.U_PRICE);
                    console.log(newData.TR_AMT);
                },
            },
            {
                dataField: "TR_AMT",
                caption: this.$t("trans_amt"),
                dataType: 'number',
                formatFloat: 2,
                allowEditing: false,
            },
            {
                dataField: "ATT01",
                caption: this.$t("att01"),
            },
            {
                dataField: "ATT02",
                caption: this.$t("att02"),
            },
            {
                dataField: "ATT03",
                caption: this.$t("att03"),
            },
            {
                dataField: "ATT04",
                caption: this.$t("att04"),
            },
            {
                dataField: "ATT05",
                caption: this.$t("att05"),
                lookup: {
                    displayExpr: "NAME",
                    valueExpr: "CODE",
                    dataSource: this.listNature
                },
            },

            {
                dataField: "SEQ",
                caption: this.$t("seq"),
                allowEditing: false,
            },
            {
                dataField: "SEQ_DIS",
                caption: this.$t("seq_dis"),
                allowEditing: false,
            }
            ];
            return head1;
        },
    },
    methods: {
        async initBody()
        {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY_BY_USER",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.companyList = result;
            } else {
                this.companyList = [];
            }

            this.selectedCompany = this.user.TCO_COMPANY_PK > 0 ? this.user.TCO_COMPANY_PK : this.companyList[0].PK;
            this.mstData.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK > 0 ? this.user.TCO_COMPANY_PK : this.companyList[0].PK;
        },

        async getCommonCodeDN() {
            const commoncode = await this._getCommonCode2(
                [
                    "ACAB0110", //0
                    "ACEI0010", //1
                    "ACBG0181", //2
                    "EACAB007", //3
                    "ACBG0040", //4
                    "ACEIS100", //5
                    "EACAB080", //6
                    "ACBG0010", //7
                    "ACEI0020"  //8
                ], //ACCR0110 "APVATRATE"
                this.selectedCompany
            );

            //status search left 
            this.statusList = commoncode[7];
            this.mstData.TR_STATUS = "1";
            this.selectedStatus = "1";

            // voucher type
            this.voucherList = await this._callProcedure("ac_sel_voucher_type", [
                this.selectedCompany,
                "ACBG0130",
                "AR",
            ]);
            if(this.voucherList.length > 0)
                this.mstData.VOUCHER_TYPE = this.voucherList[0].CODE;

            // trans ccy type
            this.transCCYList = commoncode[0];

            // EI Status type
            this.eiStatusList = commoncode[1]; //ACEI0010
            this.mstData.E_STATUS = this.eiStatusList[0].CODE;

            // invoice type type
            this.invoiceTypeList = await this._callProcedure("AC_GET_COMMONCODE_EI", [
                this.selectedCompany,
                "ACEI0020",
            ]);

            this.mstData.INVOICE_TYPE = "0";// this.invoiceTypeList[0].CODE;
            this.typeInvoiceList = commoncode[2]; //ACEI0010
            //this.mstData.INVOICE_FORM_SYMBOL = this.typeInvoiceList[0].CODE;


            //this.getDataList = commoncode[3];
            const dso_get_data = { type: 'list', selpro: 'AC_SEL_GET_DATA', para: ['EACAB014'] }
            this.getDataList = await this._dsoCall(dso_get_data, 'select', false)
            this.lstGetData = this.getDataList[0].PK

            //list item group
            this.listData = await this._callProcedure("lg_sel_itemgroup_list", [
                this.selectedCompany,
            ]);
            // 
            const result = commoncode[4];
            result.forEach((e) => {
                if (e.DEF_YN == "Y") {
                    self.txtBookCCY = e.CODE;
                    self.precision = e.VAL3;
                    self.mstData.TR_CCY = e.CODE;
                }
            });

            this.listNature = commoncode[5]; //ACEIS100
            this.invoiceDescList = commoncode[6]; //EACAB080
            this.mstData.INVOICE_DESC = "ND14";

            const dso_uom = { type: 'list', selpro: 'LG_LST_UOM_EI', para: [this.lstCompany] }
            this.listUOM = await this._dsoCall(dso_uom, 'select', false)

            // tr rate
            this.txtTrExRate = await this._getExchangeRate(
                self.to_date,
                self.selectedCompany,
                self.mstData.TR_CCY
            );
            //bk rate
            this.txtBookExRate = await this._getExchangeRate(
                self.to_date,
                self.selectedCompany,
                self.txtBookCCY
            );
        },

        async getFormNo() {

            const dso_formno_list = {
                type: "list",
                selpro: "AC_SEL_FORM_NO_DN_NOCACHE",
                para: [this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK, this.mstData.TR_DATE],
            };

            this.formNoList = await this._dsoCall(dso_formno_list, "select", false);
            if (this.formNoList.length > 0) {
                this.mstData.FORM_NO = this.formNoList[0].FORM_NO_CODE;
            }
        },

        async getSerialNo() {
            const dso_serialno_list = {
                type: "list",
                selpro: "AC_SEL_SERIAL_NO_DN_NOCACHE",
                para: [this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK, this.mstData.FORM_NO, this.mstData.TR_DATE],
            };

            this.serialNoList = await this._dsoCall(dso_serialno_list, "select", false);
            if (this.serialNoList.length > 0) {
                this.mstData.SERIAL_NO = this.serialNoList[0].SERIAL_NO_CODE;
            }
        },

        async leftSearch() {
            if (this.$refs.grdLeft != undefined) {
                await this.$refs.grdLeft.loadData();
            }
        },

        async onCellClickGridLeft(item) {
            console.log(item);
            await this.searchMaster(item.PK);
        },

        async searchMaster(p_pk) {
            const dso = {
                type: "control",
                selpro: "AC_SEL_6060036_MASTER_NOCACHE",
                para: [p_pk],
            };
            let row = await this._dsoCall(dso, "select", false);

            if (row) {
                this.mstData = { ...row };
                await this.$refs.grdItem.loadData();
                //this.txtCustomer_PK   = this.mstData.TCO_BUSPARTNER_PK;
                //this.txtCustomer_CD   = this.mstData.BUSPARTNER_ID;
            }
        },

        onAddNew() {
            this.initMasterData();
        },

        async onSave() {
            if (this.mstData.AUTO_YN == "N" && this.mstData.VOUCHER_NO == '') {
                return this.showNotification(
                    "danger",
                    this.$t("please_input_voucher_no"),
                    "",
                    4000
                );
            }
            if (this.mstData.TR_STATUS != "1") {
                return this.showNotification(
                    "warning",
                    this.$t("slip_was_confirmed_or_approved_cannot_change"),
                    "",
                    4000
                );
            }
            console.log(this.mstData);
            if (this.mstData.ATTR1 == "" || this.mstData.ATTR1 == null) {
                return this.showNotification(
                    "warning",
                    this.$t("ordering_no_is_not_null"),
                    "",
                    4000
                );
            }
            if (this.mstData.ATTR8 == "" || this.mstData.ATTR8 == null) {
                return this.showNotification(
                    "warning",
                    this.$t("stock_out_is_not_null"),
                    "",
                    4000
                );
            }
            if (this.mstData.ATTR7 == "" || this.mstData.ATTR7 == null) {
                return this.showNotification(
                    "warning",
                    this.$t("transportation_is_not_null"),
                    "",
                    4000
                );
            }
            if (this.mstData.ATTR9 == "" || this.mstData.ATTR9 == null) {
                return this.showNotification(
                    "warning",
                    this.$t("stock_in_is_not_null"),
                    "",
                    4000
                );
            }
            if (this.mstData._rowstatus != "i" && this.mstData._rowstatus != "d") {
                this.mstData._rowstatus = "u";
            }

            const dso = {
                type: "control",
                selpro: "AC_SEL_6060036_MASTER_NOCACHE",
                updpro: "ac_upd_6060036_master",
                para: [this.mstData.PK],
                elname: this.mstParas,
                data: this.mstData,
            };
            let row = await this._dsoCall(dso, "update", false);
            if (row) {
                this.mstData = {
                    ...row
                };
            }
            await this.$refs.grdLeft.loadData();
        },

        async onDelete() {
            this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_delete_this_slip"), "warning", true);
        },

        async confirmMaster() {
            this.mstData._rowstatus = "d";
            const dso = {
                type: "control",
                selpro: "ac_sel_6060036_master_nocache",
                updpro: "ac_upd_6060036_master",
                para: [this.mstData.PK],
                elname: this.mstParas,
                data: this.mstData,
            };
            let row = await this._dsoCall(dso, "update", false);
            this.initMasterData();
            await this.$refs.grdLeft.loadData();
        },

        openPartnerDialog(type) {
            if (
                this.mstData.TR_STATUS != "1" &&
                type != "search_supplier"
            ) {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            if (this.mstData.INVOICE_FORM_SYMBOL !== "P" && this.mstData.INVOICE_FORM_SYMBOL !== "T") {
                this.EiType = true;
                this.searchPartnerType = true;
            } else {
                this.EiType = false;
                this.searchPartnerType = false;
            }
            this.partnerDialogType = type;
            this.companyPK1 = this.mstData.TCO_COMPANY_PK;
            this.ActionPop = "";
            this.$refs.partnerDialog.dialogIsShow = true;

        },

        mappingPartner(item) {
            console.log(item)
            if (this.partnerDialogType == "search_supplier") {
                this.txtSearchSuplier = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                this.searchSuplierPK = item.PK;
            }
            else if (this.partnerDialogType == "supplier") {
                console.log(item)
                this.mstData.BUSPARTNER_ID = item.PARTNER_ID;
                this.mstData.BUSPARTNER_NM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                this.mstData.CUSTOMER_TAXCODE = item.TAX_CODE;
                this.mstData.ADDR1 = item.ADDR1;
                this.mstData.TCO_BUSPARTNER_PK = item.PK;
                this.mstData.TEI_CUSTOMER_PK = item.TEI_CUSTOMER_PK;
            }
        },

        toggleLeft() {
            this.showLeft = this.showLeft ? false : true;
            this.leftCols = !this.showLeft ? 0 : 3;
            this.btnIconType = !this.showLeft ? "skip_next" : "skip_prev";
        },

        async getBizPlaceList() {
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.mstData.TCO_COMPANY_PK, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.mstData.TCO_BUSPLACE_PK = this.bizPlaceList[0].PK;
            };
        },

        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY_BY_USER",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.companyList = result;
            } else {
                this.companyList = [];
            }

            this.selectedCompany = this.user.TCO_COMPANY_PK > 0 ? this.user.TCO_COMPANY_PK : this.companyList[0].PK;
            this.mstData.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK > 0 ? this.user.TCO_COMPANY_PK : this.companyList[0].PK;
        },

        cellDblClickItem(row) {
            this.itemClickRow = row;
            this.selectedRow = row;
            if (row.column.dataField == "ITEM_CODE" || row.column.dataField == "ITEM_NAME") {
                console.log(row);
                console.log(row.data.TCO_ITEM_PK);
                if (row.data.TCO_ITEM_PK != 0) {
                    console.log(row.data.TCO_ITEM_PK);
                    this.multiSelectMode = false;
                }
                else {
                    this.multiSelectMode = true;
                }
                this.dialogTitle = this.$t("item_code");
                this.listLabel = this.$t("item_group");
                this.codeLabel = this.$t("item_code");
                this.nameLabel = this.$t("item_name");
                this.dynamicHeader = this.BuildDynamicHeader("TLG_IT_ITEM");
                this.procedure = "LG_SEL_ITEM_DYNAMIC_DLG";
                this.moreParas = null;
                this.autoSearch = true;
                this.$refs.refDynamicDialog.dialogIsShow = true;
            }
        },

        async callBackDynamicDialog(item) {
            var _SEQ = 0;
            var _SEQ_DIS = 0;
            if (this.$refs.grdItem.getDataSource().length > 0) {
                var grdItemData = this.$refs.grdItem.getDataSource();
                var grdItemLength = this.$refs.grdItem.getDataSource().length - 1;
                let get_SEQ = grdItemData[grdItemLength].SEQ;
                let get_SEQ_DIS = grdItemData[grdItemLength].SEQ_DIS;
                _SEQ = Number(get_SEQ);
                _SEQ_DIS = Number(get_SEQ_DIS);
            }
            if (!this.multiSelectMode) {
                this.$refs.grdItem.setCellValue("TCO_ITEM_PK", item.PK, this.selectedRow.data.PK);
                this.$refs.grdItem.setCellValue("ITEM_CODE", item.ITEM_CODE, this.selectedRow.data.PK);
                this.$refs.grdItem.setCellValue("ITEM_NAME", item.ITEM_NAME, this.selectedRow.data.PK);
                this.$refs.grdItem.setCellValue("ITEM_UOM", item.UOM, this.selectedRow.data.PK);
                this.$refs.grdItem.setCellValue("ATT02", item.ITEM_NAME, this.selectedRow.data.PK);
            } else {

                this.$refs.grdItem.setCellValue("TCO_ITEM_PK", item[0].PK, this.selectedRow.data.PK);
                this.$refs.grdItem.setCellValue("ITEM_CODE", item[0].ITEM_CODE, this.selectedRow.data.PK);
                this.$refs.grdItem.setCellValue("ITEM_NAME", item[0].ITEM_NAME, this.selectedRow.data.PK);
                this.$refs.grdItem.setCellValue("ITEM_UOM", item[0].UOM, this.selectedRow.data.PK);
                this.$refs.grdItem.setCellValue("ATT02", item[0].ITEM_NAME, this.selectedRow.data.PK);
                for (let i = 1; i < item.length; i++) {
                    _SEQ = Number(_SEQ) + 1;
                    _SEQ_DIS = Number(_SEQ_DIS) + 1;
                    this.$refs.grdItem.addRowStruct({
                        PK: "",
                        TAC_DN_STOCK_PK: this.mstData.PK,
                        TCO_ITEM_PK: item[i].PK,
                        ITEM_CODE: item[i].ITEM_CODE,
                        ITEM_NAME: item[i].ITEM_NAME,
                        ITEM_UOM: item[i].UOM,
                        QTY: item[i].OUTPUT_QTY,
                        U_PRICE: item[i].UNIT_PRICE,
                        TR_AMT: item[i].TR_AMT,
                        ATT01: "",
                        ATT02: item[i].ITEM_NAME,
                        ATT03: "",
                        ATT04: "",
                        ATT05: "1",
                        SEQ: _SEQ,
                        SEQ_DIS: _SEQ_DIS,
                    });
                }
                // item.forEach((e) => {
                //     _SEQ =  Number(_SEQ)+ 1;
                //     _SEQ_DIS =  Number(_SEQ_DIS)+ 1;
                //     this.$refs.grdItem.addRowStruct({
                //         TAC_DN_STOCK_PK : this.mstData.PK,  
                //         TCO_ITEM_PK     : e.TCO_ITEM_PK,       
                //         ITEM_CODE       : e.ITEM_CODE,
                //         ITEM_NAME       : e.ITEM_NAME,
                //         ITEM_UOM        : e.UOM, 
                //         QTY         : e.OUTPUT_QTY,                 
                //         U_PRICE     : e.UNIT_PRICE,             
                //         TR_AMT      : e.TR_AMT,              
                //         ATT01       :"",               
                //         ATT02       :e.ITEM_NAME,                
                //         ATT03       :"",              
                //         ATT04       :"",            
                //         ATT05       :"1",                
                //         SEQ         :_SEQ,                 
                //         SEQ_DIS     :_SEQ_DIS,
                //     });
                // });
            }
        },

        onAddNewD() {
            if (this.mstData.TR_STATUS != "1") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }

            if (this.mstData.TR_STATUS == "1") {
                this.onSave();
            }
            if (this.lstGetData === "ED") {
                this.$refs.grdItem.addRowStruct({
                    PK: "",
                    TAC_DN_STOCK_PK: this.mstData.PK,
                    TCO_ITEM_PK: 0,
                    QTY: 0,
                    U_PRICE: 0,
                    TR_AMT: 0,
                    ITEM_CODE: "",
                    ITEM_NAME: "",
                    ATT01: "",
                    ATT02: "",
                    ATT03: "",
                    ATT04: "",
                    ATT05: "1",
                    SEQ: this.$refs.grdItem.getDataSource().length + 1,
                    SEQ_DIS: this.$refs.grdItem.getDataSource().length + 1,
                });

            }
            else if (this.lstGetData == "TO") {
                this.multiSelectMode = true;
                this.$refs.getDataTODialog.dialogIsShow = true;
            } else if (this.lstGetData == "RTN") {
                // console.log(this.lstGetData);
                //this.$refs.getDataODialog.dialogIsShow = true;
            }

        },

        onSaveD() {
            if (this.mstData.TR_STATUS == "1") {
                this.onSave();
            }
            if (this.mstData.TR_STATUS != "1") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            this.$refs.grdItem.saveData();
        },

        onDeleteD() {
            if (this.mstData.TR_STATUS != "1") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            this.$refs.grdItem.deleteRows();
        },

        afterData() {
            self = this;
            self.txt_total_trans = 0;
            self.txt_total_books = 0;
            var dxg_item = this.$refs.grdItem.getDataSource();
            var l_trans = 0;
            var l_books = 0;
            var l_qty = 0;
            self.txt_total_trans = l_trans;
            self.txt_total_books = l_books;
            self.txt_qty = l_qty;
            dxg_item.forEach(async (item) => {
                l_trans = l_trans + Number(item.TR_AMT);
                l_books = l_books + Number(item.TR_AMT) * Number(this.txtTrExRate / this.txtBookExRate);
                l_qty = l_qty + Number(item.QTY);
            });
            // this.total_rows = dxg_item.length + " " + this.$t("row(s)");
            self.txt_total_trans = l_trans;
            self.txt_total_books = l_books;
            self.txt_qty = l_qty;
        },

        BuildDynamicHeader(p_table_nm) {
            let header = [];
            if (p_table_nm == "TAC_ABITEM") {
                header = [{
                    dataField: "CODE",
                    caption: this.codeLabel,
                },
                {
                    dataField: "NAME",
                    caption: this.nameLabel,
                },
                ];
                return header;
            } else if (p_table_nm == "TAC_EMPLOYEE_ADV") {
                header = [{
                    dataField: "ORG_NM",
                    caption: this.$t("organization_name"),
                },
                {
                    dataField: "CODE",
                    caption: this.$t("employee_id"),
                },
                {
                    dataField: "NAME",
                    caption: this.$t("full_name"),
                },
                {
                    dataField: "FULL_FNAME",
                    caption: this.$t("full_fname"),
                },
                {
                    dataField: "JOIN_DT",
                    caption: this.$t("join_date"),
                },
                {
                    dataField: "PL_NM",
                    caption: this.$t("pl_name"),
                },
                ];
                return header;
            } else if (p_table_nm == "TAC_ABDEPOMT") {
                header = [{
                    dataField: "CODE",
                    caption: this.codeLabel,
                },
                {
                    dataField: "NAME",
                    caption: this.nameLabel,
                },
                {
                    dataField: "ACCOUNT_NO",
                    caption: this.$t("account_no"),
                },
                {
                    dataField: "CCY",
                    caption: this.$t("ccy"),
                },
                {
                    dataField: "BRANCH",
                    caption: this.$t("branch"),
                },
                ];
                return header;
            } else if (p_table_nm == "TLG_IT_ITEM") {
                header = [{
                    dataField: "ITEM_CODE",
                    caption: this.codeLabel,
                },
                {
                    dataField: "ITEM_NAME",
                    caption: this.nameLabel,
                },
                {
                    dataField: "UOM",
                    caption: this.$t("uom"),
                },
                {
                    dataField: "ITEMGRP_NAME",
                    caption: this.$t("item_grp"),
                },
                {
                    dataField: "DESCRIPTION",
                    caption: this.$t("description"),
                },
                ];
                return header;
            }
        },
        onChangeFormNo(){
            this.getSerialNo();
        },
        //     onSelectItemInfoTO(item){
        //         for ( let i = 0; i < item.length; i++ )
        //           {
        //             this.$refs.grdItem.addRowStruct({
        //                 PK          : "",
        //                 TAC_DN_STOCK_PK : this.mstData.PK,  
        //                 TCO_ITEM_PK:  item[i].TCO_ITEM_PK,        
        //                 ITEM_CODE:  item[i].ITEM_CODE,
        //                 ITEM_NAME:  item[i].ITEM_NAME,
        //                 ITEM_UOM:   item[i].UOM, 
        //                 QTY         : item[i].OUTPUT_QTY,                 
        //                 U_PRICE     : item[i].UNIT_PRICE,          
        //                 TR_AMT      : item[i].TR_AMT,               
        //                 ATT01       :"",               
        //                 ATT02       :"",                
        //                 ATT03       :"",              
        //                 ATT04       :"",            
        //                 ATT05       :"",                
        //                 SEQ         :this.$refs.grdItem.getDataSource().length + 1,                 
        //                 SEQ_DIS     :this.$refs.grdItem.getDataSource().length + 1, 

        //                 })
        //           }
        // //         if(this.selectedItemAcc === undefined)
        // //         {
        // //           for ( let i = 0; i < item.length; i++ )
        // //           {
        // //             this.$refs.grdItemInfo_N.addRowStruct({
        // //                 PK          : "",
        // //                 TCO_ITEM_PK : item[i].TCO_ITEM_PK,
        // //                 ITEM_CODE   : item[i].ITEM_CODE,
        // //                 ITEM_UOM    : item[i].UOM,
        // //                 ITEM_NAME   : item[i].ITEM_NAME,
        // //                 REMARK      : this.txtDesc_AR,
        // //                 REMARK2     : this.txtLocal_Desc_AR,
        // //                 U_PRICE     : item[i].UNIT_PRICE,
        // //                 QTY         : item[i].OUTPUT_QTY,
        // //                 EXT_PRICE   : item[i].INV_AMOUNT,
        // //                 NET_TR_AMT  : item[i].INV_AMOUNT,
        // //                 NET_BK_AMT  : item[i].INV_AMOUNT,
        // //                 ORDER_UPRICE: item[i].INV_AMOUNT,
        // //                 ORDER_TRAMT : item[i].INV_AMOUNT,
        // //                 TAC_ABACCTCODE_PK: this.txtTRANS_CR_PK,
        // //                 AC_CD       : this.txtTRANS_CR_CD,
        // //                 AC_NM       : this.txtTRANS_CR_NM,
        // //                 VAT_RATE    : this.txtVat_Tax,
        // //                 TAC_CRCA_PK : this.txtCrca_Pk,
        // //                 WH_NAME     :item[i].WH_NAME,
        // //                 TIN_WAREHOUSE_PK:item[i].TLG_IN_STORAGE_PK,
        // //                 SEQ: this.$refs.grdItemInfo_N.dataList.length+1,
        // //                 SEQ_DIS: this.$refs.grdItemInfo_N.dataList.length+1,
        // //                 ATTRIBUTE2:item[i].ITEM_NAME,
        // //                 TLG_CS_DEBITNOTE_SV_PK: item[i].TLG_CS_DEBITNOTE_M_PK,
        // //                 INV_UOM    : item[i].UOM
        // //                 })
        // //           }
        // //         }else
        // //         {
        // //         const selItem = this.selectedItemAcc
        // //         const itemAccIdx = this.itemInfoList.findIndex(x => x.PK === selItem.PK)
        // //         if(itemAccIdx > -1){
        // //         if(!this.itemInfoList[itemAccIdx]._rowstatus){
        // //           if(this.itemInfoList[itemAccIdx].PK == "")
        // //           {
        // //             this.itemInfoList[itemAccIdx]._rowstatus = "i"
        // //             for ( let i = 0; i < item.length; i++)
        // //             {
        // //                this.$refs.grdItemInfo_N.addRowStruct({
        // //                   PK          :  '',
        // //                   TCO_ITEM_PK : item[i].TCO_ITEM_PK,
        // //                   ITEM_CODE   : item[i].ITEM_CODE,
        // //                   ITEM_UOM    : item[i].UOM,
        // //                   ITEM_NAME   : item[i].ITEM_NAME,
        // //                   REMARK      : this.txtDesc_AR,
        // //                   REMARK2     : this.txtLocal_Desc_AR,
        // //                   U_PRICE     : item[i].UNIT_PRICE,
        // //                   QTY         : item[i].OUTPUT_QTY,
        // //                   EXT_PRICE   : item[i].INV_AMOUNT,
        // //                   NET_TR_AMT  : item[i].INV_AMOUNT,
        // //                   NET_BK_AMT  : item[i].INV_AMOUNT,
        // //                   ORDER_UPRICE: item[i].INV_AMOUNT,
        // //                   ORDER_TRAMT : item[i].INV_AMOUNT,
        // //                   TAC_ABACCTCODE_PK: this.txtTRANS_CR_PK,
        // //                   AC_CD       : this.txtTRANS_CR_CD,
        // //                   AC_NM       : this.txtTRANS_CR_NM,
        // //                   VAT_RATE    : this.txtVat_Tax,
        // //                   TAC_CRCA_PK : this.txtCrca_Pk,
        // //                   WH_NAME     :item[i].WH_NAME,
        // //                   TIN_WAREHOUSE_PK:item[i].TLG_IN_STORAGE_PK,
        // //                   SEQ: this.$refs.grdItemInfo_N.dataList.length+1,
        // //                   SEQ_DIS: this.$refs.grdItemInfo_N.dataList.length+1,
        // //                   ATTRIBUTE2:item[i].ITEM_NAME,
        // //                   TLG_CS_DEBITNOTE_SV_PK: item[i].TLG_CS_DEBITNOTE_M_PK,
        // //                   INV_UOM    : item[i].UOM
        // //                   })
        // //             }
        // //           }else
        // //           {
        // //             this.$refs.grdItemInfo_N.setCellSelected("TCO_ITEM_PK",  item[0].PK)  	
        // //             this.$refs.grdItemInfo_N.setCellSelected("ITEM_CODE",    item[0].ITEM_CODE)           
        // //             this.$refs.grdItemInfo_N.setCellSelected("ITEM_NAME",    item[0].ITEM_NAME)           
        // //             this.$refs.grdItemInfo_N.setCellSelected("ATTRIBUTE2",   item[0].ITEM_NAME)           
        // //             this.$refs.grdItemInfo_N.setCellSelected("WH_NAME",      item[0].WH_NAME)             
        // //             this.$refs.grdItemInfo_N.setCellSelected("TIN_WAREHOUSE_PK",item[0].TLG_IN_STORAGE_PK)
        // //             this.$refs.grdItemInfo_N.setCellSelected("ITEM_UOM",     item[0].UOM)  
        // //             this.$refs.grdItemInfo_N.setCellSelected("INV_UOM",     item[0].UOM) 
        // //           } 
        // //         } 
        // //       }  
        // //   }   
        // },
        initPara() {
            this.mstParas = [
                "_rowstatus",
                "PK", //p_tac_crca_pk
                "TCO_COMPANY_PK", //p_tco_company_pk
                "VOUCHER_TYPE",//p_voucher_type
                "AUTO_YN",//p_auto_yn
                "TR_DATE",//p_tr_date
                "VOUCHERNO",//P_VOUCHER_NO
                "PERSION_PK", //P_PERSION_PK
                "PERSION_ID", // P_PERSION_ID 
                "PERSION_NM",// P_PERSION_CD 
                "TCO_BUSPARTNER_PK",//P_TCO_BUSPARTNER_PK_CT
                "BUSPARTNER_ID",//P_CUSTOMER_ID
                "BUSPARTNER_NM",//P_CUSTOMER_NM
                "FORM_NO", //P_FORM_NO
                "SERIAL_NO",//P_SERIALNO
                "ADDR1",//P_CUSTOMER_ADD1
                "INVOICE_DATE",//P_INV_DATE
                "INVOICE_NO",//P_INVNO
                "CUSTOMER_TAXCODE",//p_customer_taxcode
                "TR_CCY",//P_TRANSCCY
                "TR_RATE",
                "INVOICE_TYPE",//P_INVOICETYPE
                "E_STATUS",//P_EISTATUS
                "E_REMARK",//P_REMARK
                "ATTR1",
                "ATTR2",
                "ATTR3",
                "ATTR4",
                "ATTR5",
                "ATTR6",
                "ATTR7",
                "ATTR8",
                "ATTR9",
                "ADDR2",//P_CUSTOMER_ADD2
                "ADDR3",//P_CUSTOMER_ADD3
                "INVOICE_DESC",//P_INVOICEDESC
                "INVOICE_DESC_2",//P_INVOICEDESC2
                "TR_STATUS",//p_tr_status
                "INVOICE_FORM_SYMBOL",//p_invoice_from_symbol
                "TCO_BUSPLACE_PK",//p_tco_busplace_pk
                "TEI_CUSTOMER_PK"
            ];
        },
        initMasterData() {
            this.mstData = {
                _rowstatus: "i",
                PK: "",
                P_TAC_CRCA_PK: "",
                TCO_COMPANY_PK: this.selectedCompany,
                VOUCHER_TYPE: this.mstData.VOUCHER_TYPE,
                AUTO_YN: this._getAutoYn,
                TR_DATE: this._CurrentDate(),
                VOUCHERNO: "",
                PERSION_PK: this.user.PK,
                PERSION_ID: this.user.USER_ID,
                PERSION_NM: this.user.USER_ID + ' - ' + this.user.USER_NAME,
                TCO_BUSPARTNER_PK: "",
                BUSPARTNER_ID: "",
                BUSPARTNER_NM: "",
                FORM_NO: this.mstData.FORM_NO,
                SERIAL_NO: this.mstData.SERIAL_NO,
                ADDR1: "",
                INVOICE_DATE: this._CurrentDate(),
                INVOICE_NO: "",
                CUSTOMER_TAXCODE: "",
                TR_CCY: this.txtBookCCY,
                TR_RATE: this.txtTrExRate,
                INVOICE_TYPE: this.mstData.INVOICE_TYPE,
                E_STATUS: this.mstData.E_STATUS,
                E_REMARK: "",
                ATTR1: "",
                ATTR2: "",
                ATTR3: "",
                ATTR4: "",
                ATTR5: "",
                ATTR6: "",
                ATTR7: "",
                ATTR8: "",
                ATTR9: "",
                ADDR2: "",
                ADDR3: "",
                INVOICE_DESC: "ND14",
                INVOICE_DESC_2: "",
                TR_STATUS: "1",
                TCO_BUSPLACE_PK: this.mstData.TCO_BUSPLACE_PK,
                INVOICE_FORM_SYMBOL: this.mstData.INVOICE_FORM_SYMBOL,
                TEI_CUSTOMER_PK: ""
            };
            // if (this.$refs.grdItem)
            //     this.$refs.grdItem.Clear();
        },
    },
};
</script>
