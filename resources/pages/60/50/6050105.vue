<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row dense class="pt-1">
        <v-col v-show="showLeft" :cols="leftCols">
            <v-row dense>
                <v-col cols="12">
                    <v-card>
                        <v-row dense class="pa-1">
                            <v-col cols="9">
                                <BaseSelect :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" />
                            </v-col>
                            <v-spacer />
                            <v-col cols="3">
                                <div class='d-flex'>
                                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="leftSearch" />
                                </div>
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
                            <v-col cols="4">
                                <BaseSelect :label="$t('voucher_type')" v-model="selectedSearchVoucher" :lstData="searchVoucherList" item-text="NAME" item-value="CODE" />
                            </v-col>
                            <v-col cols="8">
                                <BaseInput :label="$t('voucher_no')" v-model="txtSearchVoucherNo" @keyPressEnter="leftSearch" />
                            </v-col>
                        </v-row>
                        <v-row dense class='pl-1 pr-1'>
                            <v-col cols="4">
                                <BaseSelect :label="$t('status')" v-model="selectedStatus" :lstData="statusList" item-text="NAME" item-value="CODE" />
                            </v-col>
                            <v-col cols="8">
                                <BaseInput :label="$t('supplier')" v-model="txtSearchSuplier" @dblClick="openPartnerDialog('search_supplier')" />
                            </v-col>
                        </v-row>
                    </v-card>
                    <!--left table-->
                    <v-row dense class="pa-1">
                        <v-col cols="12">
                            <DataGridView ref="grdLeft" :header="grdLeftHeader" sel_procedure="AC_SEL_6050105_EXP_ACCRUE_LST" select_mode="Single" :filter_paras="[
                              selectedCompany, from_date, to_date, selectedStatus, txtSearchSeq, txtSearchVoucherNo, txtSearchInvoiceNo, searchSuplierPK 
                              ]" :is_allow_paste="false" :max_height="limitHeight" @cellClickData="onCellClickGridLeft" />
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
                                <BaseButton :icon_type="btnIconType" :disabled="isProcessing" btn_type='icon' @onclick="toggleLeft" />
                                <v-spacer />
                                <div class="d-flex">
                                    <BaseButton icon_type="new" :btn_text="$t('addnew')" :disabled="isProcessing" @onclick="onAddNew" />
                                    <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btnStatus || isProcessing" @onclick="onSave" />
                                    <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="(mstData.TR_STATUS != '1' && mstData.TR_STATUS != '3')|| isProcessing " @onclick="onDelete" />
                                    <BaseButton icon_type="copy" :btn_text="$t('copy')" :disabled="isProcessing" @onclick="onCopy" />

                                    <BaseButton icon_type="confirm" :btn_text="$t('confirm')" :disabled="mstData.TR_STATUS != '1' || isProcessing" @onclick="onConfirm" />
                                    <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="mstData.TR_STATUS != '2' || isProcessing" @onclick="onCancel_M" />
                                    <BaseButton icon_type="replicate" :btn_text="$t('replicate')" :disabled="mstData.TR_STATUS != '3' ||isProcessing" @onclick="onReplicate" />
                                    <BaseButton :icon_type="btnReportIco" :btn_text="btnReportNM" :disabled="isProcessing" @onclick="print" />
                                </div>
                            </v-row>
                            <v-row dense class="pl-1 pr-1">
                                <v-col cols="3">
                                    <BaseSelect :label="$t('company')" v-model="mstData.TCO_COMPANY_PK" :lstData="companyList" item-text="TEXT" item-value="PK" mandatory validate-on-blur :rules="validationRule.require" />
                                </v-col>
                                <v-col cols="2">
                                    <BaseSelect :label="$t('biz_place')" v-model="mstData.TCO_BUSPLACE_PK" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" mandatory validate-on-blur :rules="validationRule.require" />
                                </v-col>
                                <v-col cols="1">
                                    <BaseDatePicker default :label="$t('trans_date')" v-model="mstData.TR_DATE" :rules="validationRule.require" mandatory :clearable="false" />
                                </v-col>
                                <v-col cols="1">
                                    <BaseInput ref="status" :label="$t('status')" disabled :value="_formatSlipStatus(mstData.TR_STATUS)" />
                                </v-col>
                                <v-col cols="1">
                                    <BaseCheckbox v-model="mstData.AUTO_YN" :label="$t('auto')" true-value="Y" false-value="N" />
                                </v-col>
                                <v-col cols="1">
                                    <BaseSelect :label="$t('voucher_type')" v-model="mstData.VOUCHER_TYPE" :lstData="voucherList" item-text="NAME" item-value="CODE" />
                                </v-col>
                                <v-col cols="1">
                                    <BaseInput :label="$t('voucher_no')" :disabled="mstData.AUTO_YN == 'Y'" v-model="mstData.VOUCHER_NO" />
                                </v-col>
                                <v-col cols="1">
                                    <BaseInput :label="$t('seq')" v-model="mstData.TAC_HGTRH_PK" />
                                </v-col>
                            </v-row>
                            <v-row dense class="pl-1 pr-1">
                                <v-col cols="3">
                                    <BaseInput :label="$t('supplier')" v-model="mstData.VENDOR_NM" @dblClick="openPartnerDialog('supplier')" mandatory :clearable="false">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="openPartnerDialog('supplier')">mdi-window-restore</v-icon>
                                                </template>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="mstData.VENDOR_NM='',mstData.VENDOR_PK=''">mdi-eraser</v-icon>
                                                </template>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                                <v-col cols="3">
                                    <BaseInput :label="$t('ap')" v-model="mstData.AP_NM" @dblClick="openPartnerDialog('ap')" :clearable="false">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="openPartnerDialog('ap')">mdi-window-restore</v-icon>
                                                </template>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="mstData.AP_NM ='', mstData.AP_PK=''">mdi-eraser</v-icon>
                                                </template>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                                <v-col cols="3">
                                    <BaseInput :label="$t('account_ap')" v-model="mstData.AC_NM" @dblClick="openAccountDialog('ap-account')" :clearable="false" mandatory>
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog('ap-account')">mdi-window-restore</v-icon>
                                                </template>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                                <v-col cols="2">
                                    <BaseSelect :label="$t('fee_type')" v-model="mstData.FEE_TYPE" :lstData="FeeTypeList" item-text="NAME" item-value="CODE" />
                                </v-col>
                            </v-row>
                            <v-row dense class="pl-1 pr-1">

                                <v-col cols="3">
                                    <BaseInput :label="$t('description')" v-model="mstData.REMARK" mandatory />
                                </v-col>
                                <v-col cols="3">
                                    <BaseInput :label="$t('description_local')" v-model="mstData.REMARK2" mandatory />
                                </v-col>
                                <v-col cols="3">
                                    <BaseInput :label="$t('vat_descr')" v-model="mstData.VAT_REMARK" mandatory />
                                </v-col>
                                <v-col cols="3">
                                    <BaseInput :label="$t('local_vat_descr')" v-model="mstData.VAT_REMARK2" mandatory />
                                </v-col>
                            </v-row>

                            <v-row dense class="pl-1 pr-1">

                                <v-col cols="1">
                                    <BaseInput :label="$t('serial_no')" v-model="mstData.SERIAL_NO" />
                                </v-col>
                                <v-col cols="1">
                                    <BaseDatePicker default :label="$t('invoice_date')" v-model="mstData.INVOICE_DATE" :clearable="false" />
                                </v-col>
                                <v-col cols="1">
                                    <BaseInput :label="$t('invoice_no')" v-model="mstData.INVOICE_NO" />
                                </v-col>
                                <v-col cols="2">
                                    <BaseInput :label="$t('trans_amt')" v-model="mstData.TRANS_AMT" number precision="2" :disabled="true"/> 
                                    <!-- @keyPressEnter="OnChangTrans" -->
                                </v-col>
                                <v-col cols="2">
                                    <BaseInput :label="$t('books_amt')" v-model="mstData.BOOKS_AMT" number precision="0" :disabled="true"/>
                                </v-col>
                                <v-col cols="1">
                                    <BaseInput :label="$t('trans_amt_vat')" v-model="mstData.TRANS_AMT_VAT" number precision="2" :disabled="true"/>
                                </v-col>
                                <v-col cols="1">
                                    <BaseInput :label="$t('books_amt_vat')" v-model="mstData.BOOKS_AMT_VAT" number precision="0" :disabled="true"/>
                                </v-col>
                                <v-col cols="1">
                                    <BaseSelect :label="$t('vat_rate')" v-model="mstData.VAT_RATE" :lstData="vatList" item-text="NAME" item-value="CODE" /> 
                                </v-col>
                                <v-col cols="1">
                                    <span> {{total_rows_ap}}</span>
                                </v-col>
                            </v-row>
                            <v-row dense class="pl-1 pr-1 pb-1">
                                <v-col>
                                    <div class="d-flex">
                                        <BaseButton :icon_type="myIcon" :btn_text="$t('other_infor')" :disabled="isProcessing" @onclick="onDisplayTab" />
                                    </div>
                                </v-col>
                                <v-spacer />
                                <v-col cols="11">
                                    <span v-show="showContract">
                                        <v-row dense>

                                            <v-col cols="3">
                                                <BaseInput :label="$t('trans_type')" disabled v-model="mstData.TRANS_NAME" mandatory validate-on-blur :rules="validationRule.require" />
                                            </v-col>
                                            <v-col cols="1">
                                                <BaseInput :label="$t('book_ccy')" v-model="txtBookCCY" :clearable="false" disabled />
                                            </v-col>
                                            <v-col cols="1">
                                                <BaseInput :label="$t('book_ex_rate')" v-model="mstData.BK_RATE" :clearable="false" disabled number />
                                            </v-col>

                                            <v-col cols="1">
                                                <BaseSelect :label="$t('tr_ccy')" v-model="mstData.TR_CCY" :lstData="transCCYList" item-text="CODE" item-value="CODE" mandatory />
                                            </v-col>
                                            <v-col cols="1">
                                                <BaseInput :label="$t('trans_ex_rate')" v-model="mstData.TR_RATE" :clearable="false" number />
                                            </v-col>
                                        </v-row>
                                    </span>
                                </v-col>
                            </v-row>
                            <v-row dense>
                                <v-col cols="12">
                                    <v-row dense class="pl-1 pr-1">
                                        <v-col cols="12">
                                            <div class="d-flex d-flex justify-end">
                                                <BaseButton icon_type="new" :btn_text="$t('addnew')" :disabled="isProcessing" @onclick="onAddNewAP" />
                                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btnStatus || isProcessing" @onclick="onSaveAP" />
                                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="(mstData.TR_STATUS != '1' && mstData.TR_STATUS != '3')|| isProcessing " @onclick="onDeleteAP" />
                                            </div>
                                        </v-col>
                                    </v-row>
                                    <v-row dense>
                                        <v-col cols="12">
                                            <v-row dense class="pl-1 pr-3">
                                                <v-col cols="12" class="overflow-y-hidden overflow-x-hidden">
                                                    <DataGridView ref="grdAP" :header="grdAPMaterHeader" sel_procedure="AC_SEL_6050105_DTL_EXPACRUE_AP" upd_procedure="AC_UPD_6050105_DTLEXP_ACCRUEAP" select_mode="Single" :update_paras="[
                                                            'ROW_NUM','PK', 'TAC_ALLEXP_ACCRUE_PK', 'TCO_BUSPARTNER_PK', 'TCO_BUSPARTNER_PK_AP','TAC_ABACCTCODE_PK', 'TAC_ABACCTCODE_PK_VAT', 'CCY', 'TR_RATE', 'BK_RATE', 'TRANS_AMT', 'BOOKS_AMT', 'TRANS_AMT_VAT', 'BOOKS_AMT_VAT', 
                                                            'REMARK', 'REMARK2', 'REMARK3', 'VAT_REMARK', 'VAT_REMARK2', 'VAT_RATE', 'SERIAL_NO', 'INVOICE_DATE', 'INVOICE_NO', 'FEE_TYPE'
                                                        ]" :filter_paras="[this.mstData.PK]" :is_allow_paste="false" :max_height="limitHeight * 0.7 - 300" @openpopup="cellDblClickAP" @row-updated="onSelectionChangedAP" @setDataSource="onAfterLoadAP"/>
                                                </v-col>
                                            </v-row>
                                        </v-col>
                                    </v-row>
                                </v-col>
                            </v-row>
                        </v-card>
                    </v-form>
                </v-col>
            </v-row>
            <v-row dense>
                <v-col cols="2">
                    <v-btn-toggle dense mandatory :color="currentTheme" v-model="selectedTab">
                        <v-btn value="tabControl">{{ $t("control") }}</v-btn>
                        <v-btn value="tabItem">{{ $t("allocated_info") }}</v-btn>
                    </v-btn-toggle>
                </v-col>
            </v-row>
            <v-row dense>
                <v-col cols="1">
                    <span v-show="selectedTab == 'tabItem'"> {{total_rows}}</span>
                </v-col>
                <v-col cols="5">
                    <v-row no-gutters>
                        <v-col md="4">
                            <BaseInput v-show="selectedTab == 'tabItem'" :label="$t('trans_amt')" v-model="txt_total_trans" number precision="2"/>
                        </v-col>
                        <v-col md="4" class="pl-2">
                            <BaseInput v-show="selectedTab == 'tabItem'" :label="$t('book_amt')" v-model="txt_total_books" number precision="0" />
                        </v-col>
                        <v-col md="4" class="pl-2"><BaseSelect :label="$t('get_div_type')" v-model="lstGetDivAmt" :lstData="getDivAmtList" item-text="NAME" item-value="CODE" v-show="selectedTab == 'tabItem'" />
                        </v-col>
                    </v-row>
                </v-col>
                <v-col cols="2">
                    <span>
                        <div class="d-flex" v-show="selectedTab == 'tabItem'">
                            <BaseSelect :label="$t('get_data_type')" v-model="lstGetData" :lstData="getDataList" item-text="NAME" item-value="CODE" v-show="selectedTab == 'tabItem'" />
                        </div>
                    </span>
                </v-col>
                <v-col cols="4">
                    <div class="d-flex justify-end">
                        <BaseButton icon_type="new" :btn_text="$t('fee_item')" :disabled="isProcessing" @onclick="On_Click" v-show="selectedTab == 'tabItem'" />
                        <BaseButton icon_type="new" :btn_text="$t('addnew')" :disabled="isProcessing" @onclick="onAddNewD" />
                        <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btnStatus || isProcessing" @onclick="onSaveD" />
                        <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="(mstData.TR_STATUS != '1' && mstData.TR_STATUS != '3')|| isProcessing " @onclick="onDeleteD" />
                    </div>
                </v-col>
            </v-row>
            <v-row dense>
                <v-col cols="12">
                    <v-row dense class="pl-1 pr-1" v-show="selectedTab == 'tabItem'">
                        <v-col cols="4"></v-col>
                        <v-col cols="2">

                        </v-col>
                    </v-row>
                    <v-row dense>
                        <v-col cols="12">
                            <v-row dense class="pl-1 pr-3">
                                <v-col cols="12" v-show="selectedTab == 'tabControl'">
                                    <DataGridView ref="grdControl" :header="grdControlHeader" sel_procedure="AC_SEL_6050105_EXP_INFOR" upd_procedure="AC_UPD_6050105_EXP_INFOR" select_mode="Single" :update_paras="[
                                'PK' ,
                                'TAC_ABITEM_PK',
                                'IN_TYPE',
                                'DATA_TYPE',
                                'ITEM',
                                'TAC_ALLEXP_ACCRUE_PK',
                                'ITEM_TABLE_PK',
                                'TABLE_NM'
                              ]" :filter_paras="[this.mstData.PK]" :is_allow_paste="false" :max_height="limitHeight * 0.7 - 180" @cellDblClick="cellDblClickControl" />
                                </v-col>
                                <v-col cols="12" v-show="selectedTab == 'tabItem'" class="overflow-y-hidden overflow-x-hidden">
                                    <DataGridView ref="grdItem" :header="grdItemHeader" sel_procedure="AC_SEL_6050105_DTL_EXP_ACCRUE" upd_procedure="AC_UPD_6050105_DTL_EXP_ACCRUE" select_mode="Single" :update_paras="[
                                            'PK',  'REF_NO',    'TCO_ITEM_PK',  'TAC_ABACCTCODE_PK',
                                            'QTY', 'NET_TRANS_AMT',  'NET_BOOKS_AMT',
                                            'TRANS_AMT_ALLOCATE', 'BOOKS_AMT_ALLOCATE',  'REMARK',  'REMARK2',
                                            'TAC_CRDAD_PK', 'TAC_CRDAD_OTHER_PK', 'TAC_ALLEXP_ACCRUE_PK', 'TAC_ABPL_PK',
                                            'TLG_IN_WAREHOUSE_PK', 'TABLE_PK', 'TABLE_NM',    
                                        ]" :filter_paras="[this.mstData.PK]" :is_allow_paste="false" :max_height="limitHeight * 0.7 - 180" @openpopup="cellDblClickItem" @row-updated="onSelectionChangeItem"/>
                                </v-col>
                            </v-row>
                        </v-col>
                    </v-row>
                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <account-dialog ref="accountDialog" :multiSelectMode="multiSelectMode" @returnAccountInfo="mappingAccount"></account-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner"></partner-dialog>
    <cost-center-dialog ref="refPLCenter" :companyPK="user.TCO_COMPANY_PK" @returnData="callBackPLCenter"></cost-center-dialog>
    <dynamic-dialog ref="refDynamicDialog" :companyPK="user.TCO_COMPANY_PK" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" :multiSelectMode="multiSelectMode" @returnData="callBackDynamicDialog"></dynamic-dialog>
    <confirm-dialog ref="refConfirmDialog" @onConfirm="confirmMaster"></confirm-dialog>
    <get-apother-accrued-dialog ref="refGetAPOtherDialog" :vendorPK="this.mstData.VENDOR_PK" :vendorNM="this.mstData.VENDOR_NM" @callBackData="callBackDynamicDialog"></get-apother-accrued-dialog>
    <get-ap-accrued-dialog ref="refGetAPDialog" :vendorPK="this.mstData.VENDOR_PK" :vendorNM="this.mstData.VENDOR_NM" @callBackData="callBackDynamicDialog"></get-ap-accrued-dialog>
    <free-item-dialog ref="refFreeItemDialog" @callBackData="callBackFreeItem"></free-item-dialog>
    <warehouse-acc-dialog ref="warehouseDialog" :companyPK="user.TCO_COMPANY_PK" :multiSelectMode="false" @callBackData="onGetDataWH"></warehouse-acc-dialog>
</v-container>
</template>

<script>
import GetAPOther from "@/components/dialog/GetAPOther_6050105";
import GetAP from "@/components/dialog/GetAP_6050105";
import FreeItemDialog from "@/components/dialog/FreeItemDialog";
import WarehouseAccDialog from '@/components/dialog/WarehouseAccDialog';
export default {
    layout: "default",
    middleware: "user",
    components: {
        DataGridView: () => import("@/components/control/DataGridView"),
        ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
        DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
        CostCenterDialog: () => import("@/components/dialog/CostCenterDialog"),
        accountDialog: () => import("@/components/dialog/AccountDialog"),
        partnerDialog: () => import("@/components/dialog/PartnerDialog"),
        transactionTypeDialog: () => import("@/components/dialog/TransactionTypeDialog"),
        datePicker: () => import("@/components/control/DatePicker"),
        WarehouseAccDialog,
        'get-apother-accrued-dialog': GetAPOther,
        'get-ap-accrued-dialog': GetAP,
        'free-item-dialog': FreeItemDialog
    },
    data: () => ({
        uomList: [],
        txtSearchSuplier: "",
        searchSuplierPK: "",
        txtVatCCY: "",
        txtVatExRate: "",
        transCCYList: [],
        grdTaxList: [],
        selectedTab: undefined,
        initParaList: [],
        precision: 2,
        formIsValid: undefined,
        statusList: [],
        btnStatus: false,
        moreParas: null,
        autoSearch: false,
        dynamicHeader: [],
        listLabel: "",
        listData: [],
        codeLabel: "",
        nameLabel: "",
        dialogTitle: "",
        procedure: "",
        multiSelectMode: false,
        mstData: {},
        searchVoucherList: [],
        selectedSearchVoucher: "RV",
        txtSearchSuplier: "",
        txtSearchInvoiceNo: "",
        txtSearchVoucherNo: "",
        txtSearchSeq: "",
        selectedStatus: "1",
        showLeft: true,
        leftCols: 3,
        btnIconType: "skip_prev",
        myIcon: "down",
        showContract: false,
        ctlCols: 0,
        showCtl: false,
        companyList: [],
        selectedCompany: "",
        voucherList: [],
        languageList: [],
        txtBookExRate: "",
        selectedFeeType: "SER",
        txtBookCCY: "",
        FeeTypeList: [],
        from_date: "",
        to_date: "",
        exchangeRateList: [],
        selectedRow: null,
        partnerDialogType: "",
        vatList: [],
        mstParas: [],
        itemClickRow: "",
        aPClickRow: "",
        getDataList: [],
        lstGetData: '',
        total_rows: 0,
        total_rows_ap: "",
        txt_total_trans: "0",
        txt_total_books: "0",
        bizPlaceList: [],
        selectBizPlace: "",
        selectedRowsDataAP: [],
        lstGetDivAmt: "",
        getDivAmtList : [],
        initAccList: [],
        //show
        showContract: false,
        btnReportIco: "excel",
        btnReportNM: "excel",
    }),

    watch: {
        txtSearchSuplier(val) {
            if (!val) {
                this.searchSuplierPK = "";
            }
        },
        selectedTab(val) {
            if (val == "tabControl") {
                if (this.mstData.PK > 0 && this.$refs.grdControl) {
                    this.$refs.grdControl.loadData();
                }
            } else if (val == "tabItem") {
                if (this.mstData.PK > 0 && this.$refs.grdItem) {
                    this.$refs.grdItem.loadData();

                }
                this.On_Sum();
            }
        },
        async "mstData.TRANS_AMT_VAT"(val) {
        },
        async "mstData.TRANS_AMT"(val) {
        },
        async "mstData.BOOKS_AMT"(val) {
        },
        async "mstData.TR_DATE"(val) {
            if (val) {
                this.exchangeRateList = await this._getExChangRateList(
                    this.selectedCompany,
                    this.mstData.TR_DATE
                );
            }
        },
        "mstData.AUTO_YN"(val) {
            if (val == "Y") {
                if (this.mstData.TR_STATUS == "N") {
                    this.mstData.VOUCHER_NO = "";
                }
            }
        },
        from_date(val) {
            if (val) {
                this.leftSearch();
            }
        },
        selectedStatus(val) {
            if (!val) {
                this.selectedStatus = "%";
            }
            this.leftSearch();
        },
        "mstData.PARTNER_NAME"(val) {
            if (!val) {
                this.mstData.VENDOR_PK = "";
            }
        },
        async "mstData.TR_CCY"(val) {
            this.mstData.TR_RATE = await this._getExchangeRate(
                this.to_date,
                this.selectedCompany,
                val
            );
            //this.OnChangTrans(this.mstData.TRANS_AMT);
        },
        "mstData.TR_STATUS"(val) {
            if (val == "0" || val == "2" || val == "3") {
                this.btnStatus = true;
            } else {
                this.btnStatus = false;
            }
        },
        "mstData.VAT_RATE"(val) {
        //     var v_vat_trans_amt = 0,
        //         v_vat_books_amt = 0,
        //         l_trans_amt = 0;
        //     var v_vat_rate = val;
        //     const l_vat = this.vatList.find(x => x.CODE == v_vat_rate);
        //     var l_val_3 = l_vat.VAL3;
        //     l_trans_amt = this.mstData.TRANS_AMT;
        //     if (this.transCCYList != "VND") {
        //         v_vat_trans_amt = Math.round(l_trans_amt * Number(l_val_3) / 100 * 100) / 100; //Math.round(Number(this.mstData.TRANS_AMT) * Number(v_vat_rate) / 100 * 100) / 100 ; 
        //         v_vat_books_amt = Math.round(v_vat_trans_amt * (this.mstData.TR_RATE / this.mstData.BK_RATE)); //Math.round(Number(this.mstData.TRANS_AMT) * Number(v_vat_rate) / 100 * 100) / 100 ; 
        //     } else {
        //         v_vat_trans_amt = Math.round(l_trans_amt * Number(l_val_3) / 100); //Math.round(Number(this.mstData.TRANS_AMT) * Number(v_vat_rate) / 100) ;
        //         v_vat_books_amt = Math.round(v_vat_trans_amt * (this.mstData.TR_RATE / this.mstData.BK_RATE));
        //     }
        //     this.mstData.TRANS_AMT_VAT = v_vat_trans_amt;
        //     this.mstData.BOOKS_AMT_VAT = v_vat_books_amt;

        },
    },
    async created() {
        this.flagCheck = true;
        //this.companyList = await this._getCompanyByUser(this.user.PK);
        this.getCompanyList();
        this.selectedCompany =
            this.user.TCO_COMPANY_PK > 0 ?
            this.user.TCO_COMPANY_PK :
            this.companyList[0].PK;
        const self = this;

        const commoncode = await this._getCommonCode2(
            [
                "ACAB0110",
                "EACAB038",
                "COAB0070",
                "GFQC0016",
                "ACBG0010",
                "ACCR0110", //"APVATRATE",
                "ACBG0040",
                "EACAB007",
                "EACAB072",
                "ACJS0220",
                "EACAB011"
            ],
            this.selectedCompany
        );
        this.transCCYList = commoncode[0];
        let vatList = await this._getCommonCode('EACAB038', ''); //commoncode[1];
        this.languageList = commoncode[2];
        const result_FeeType = await this._getCommonCode('EACAB072', '');
        this.FeeTypeList = result_FeeType; //commoncode[8];
        this.statusList = commoncode[4];
        const result_VatList = await this._getCommonCode('ACCR0110', '');
        this.vatList = result_VatList; //commoncode[5];
        console.log(this.vatList);
        const result = commoncode[6];

        
        const result_DivAmtType = await this._getCommonCode('ACJS0220', '');
        this.getDivAmtList = result_DivAmtType; //commoncode[8];

        // this.getDataList = commoncode[7];
        // this.lstGetData = 'OAP';

        var l_getDataList = [...commoncode[7]];
        l_getDataList = l_getDataList.filter(x => x.CODE == "OAP" || x.CODE == "AP")
        this.getDataList = l_getDataList.sort(function (a, b) {
            return a.ORD - b.ORD;
        });
        if (this.getDataList.length > 0) {
            this.lstGetData = this.getDataList[0].CODE;
        }
        result.forEach((e) => {
            if (e.DEF_YN == "Y") {
                self.txtBookCCY = e.CODE;
                self.precision = e.VAL3;
                self.mstData.TR_CCY = e.CODE;
            }
        });
        this.statusList.push({
            CODE: "",
            NAME: this.$t("all")
        });
        this.txtVatCCY = vatList[0].CODE;
        this.txtVatExRate = await this._getExchangeRate(
            this.to_date,
            this.selectedCompany,
            this.txtVatCCY
        );
        this.searchVoucherList = await this._callProcedure("ac_sel_voucher_type", [
            this.selectedCompany,
            "ACBG0130",
            "AP",
        ]);
        this.listData = await this._callProcedure("lg_sel_itemgroup_list", [
            this.selectedCompany,
        ]);
        this.initParaList = await this._callProcedure("ac_sel_6050040_initpara", [
            this.selectedCompany,
            "EACAB011",
            "6050040",
        ]);
        this.uomList = await this._callProcedure("lg_lst_uom", [
            this.selectedCompany,
        ]);
        this.mstData.TRANS_NAME =
            this.initParaList[0].TR_TYPE + " - " + this.initParaList[0].TR_TPNM;
        this.mstData.TAC_ABTRTYPE_PK = this.initParaList[0].PK;
        this.mstData.AC_NM =
            this.initParaList[0].AC_CD + " - " + this.initParaList[0].AC_NM;
        this.mstData.TAC_ABACCTCODE_PK = this.initParaList[0].TAC_ABACCTCODE_PK;
        this.selectedSearchVoucher = this.searchVoucherList[0].CODE;
        this.mstData.VOUCHER_TYPE = this.selectedSearchVoucher;
        this.voucherList = [...this.searchVoucherList];

        this.mstData.TR_CCY = self.mstData.TR_CCY;
        this.txtBookExRate = await this._getExchangeRate(
            this.to_date,
            this.selectedCompany,
            this.txtBookCCY
        );
        this.initAccList = await this._callProcedure("ac_sel_6050105_initpara", [
            this.selectedCompany,
            "EACAB011",
            "6050105",
        ]);
        this.initPara();
        this.initMasterData();
        this.getBizPlaceList();
        this.onChangePDFExcel();
    },
    computed: {
        rightCols() {
            return 12 - this.leftCols;
        },
        grdLeftHeader() {
            self = this;
            const head1 = [{
                    dataField: "SEQ",
                    caption: this.$t("seq"),
                    width: "auto",
                    allowEditing: false,
                },
                {
                    dataField: "VOUCHERNO",
                    caption: this.$t("voucher_no"),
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
                    dataField: "ISSUED_INVOICE",
                    caption: this.$t("invoice_no"),
                    width: "auto",
                    allowEditing: false,
                },
                {
                    dataField: "TRANS_AMT",
                    caption: this.$t("trans_amt"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 2)}`;
                    },
                    width: "auto",
                    allowEditing: false,
                },
                {
                    dataField: "BOOKS_AMT",
                    caption: this.$t("books_amt"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 2)}`;
                    },
                    width: "auto",
                    allowEditing: false,
                },
            ];
            return head1;
        },
        grdControlHeader() {
            const head1 = [{
                    dataField: "ITEM_NM",
                    caption: this.$t("item_alias"),
                    allowEditing: false,
                },
                {
                    dataField: "ITEM_LNM",
                    caption: this.$t("item_code"),
                    allowEditing: false,
                },
                {
                    dataField: "ITEM",
                    caption: this.$t("item_name"),
                    allowEditing: true,
                },
            ];
            return head1;
        },
        grdItemHeader() {
            const self = this;
            let head1 = [];
            /*PK, REF_NO, TCO_ITEM_PK, ITEM_CODE, ITEM_NAME, 
            TAC_ABACCTCODE_PK, AC_CD, AC_NM, NET_TRANS_AMT, NET_BOOKS_AMT, TRANS_AMT_ALLOCATE, BOOKS_AMT_ALLOCATE, TRANS_AMT_ACTUAL, BOOKS_AMT_ACTUAL, 
            REMARK, REMARK2, TAC_CRDAD_PK, TAC_CRDAD_OTHER_PK, TAC_ALLEXP_ACCRUE_PK, TAC_ABPL_PK, PL_CD, PL_NM, TLG_IN_WAREHOUSE_PK, WAREHOUSE, TABLE_PK, TABLE_NM*/
            head1 = [{
                    dataField: "REF_NO",
                    caption: this.$t("ref_no"),
                    allowEditing: false,
                },
                {
                    dataField: "ITEM_CODE",
                    caption: this.$t("item_code"),
                    allowEditing: false,
                    cellTemplate: "popup",
                },
                {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name"),
                    allowEditing: false,
                    cellTemplate: "popup",
                },
                {
                    dataField: "AC_CD",
                    caption: this.$t("ac_cd"),
                    allowEditing: false,
                    cellTemplate: "popup",
                },
                {
                    dataField: "AC_NM",
                    caption: this.$t("ac_nm"),
                    allowEditing: false,
                    cellTemplate: "popup",
                },
                {
                    dataField: "QTY",
                    caption: this.$t("qty"),
                    allowEditing: true,
                    dataType: 'number',
                    formatFloat: 2,
                    setCellValue(newData, value, currentRowData) {
                        newData.QTY = value;
                       // self.OnDivideFeeAmount();
                    }
                },
                {
                    dataField: "NET_TRANS_AMT",
                    caption: this.$t("net_trans_amt"),
                    allowEditing: true,
                    alignment: "right",
                    dataType: 'number',
                    formatFloat: 2,
                    setCellValue(newData, value, currentRowData) {
                        newData.NET_TRANS_AMT = value;
                       // self.OnDivideFeeAmount();
                    }
                },
                {
                    dataField: "NET_BOOKS_AMT",
                    caption: this.$t("net_books_amt"),
                    allowEditing: true,
                    dataType: 'number',
                    formatFloat: 0,
                },
                {
                    dataField: "TRANS_AMT_ALLOCATE",
                    caption: this.$t("trans_amt_allocate"),
                    allowEditing: true,
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 2)}`;
                    },
                },
                {
                    dataField: "BOOKS_AMT_ALLOCATE",
                    caption: this.$t("books_amt_allocate"),
                    allowEditing: true,
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, self.precision)}`;
                    },
                },
                {
                    dataField: "REMARK",
                    caption: this.$t("description"),
                    allowEditing: true,
                },
                {
                    dataField: "REMARK2",
                    caption: this.$t("description_local"),
                    allowEditing: true,
                },
                {
                    dataField: "PL_CD",
                    caption: this.$t("pl_cd"),
                    allowEditing: false,
                    cellTemplate: "popup",
                },
                {
                    dataField: "PL_NM",
                    caption: this.$t("pl_nm"),
                    allowEditing: false,
                    cellTemplate: "popup",
                }, {
                    dataField: "WAREHOUSE",
                    caption: this.$t("warehouse"),
                    allowEditing: false,
                    cellTemplate: "popup",
                }, {
                    dataField: "TABLE_PK",
                    caption: this.$t("table_pk"),
                    allowEditing: false,
                    cellTemplate: "popup",
                }, {
                    dataField: "TABLE_NM",
                    caption: this.$t("table_nm"),
                    allowEditing: false,
                    cellTemplate: "popup",
                },
            ];
            return head1;
        },
        grdAPMaterHeader() {
            const self = this;
            let head1 = [];
            head1 = [{
                    dataField: "ROW_NUM",
                    caption: this.$t("no"),
                    allowEditing: false,
                },
                {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("supplier"),
                    cellTemplate: "popup",
                },
                {
                    dataField: "AP_NM",
                    caption: this.$t("ap"),
                    cellTemplate: "popup",
                },
                {
                    dataField: "SERIAL_NO",
                    caption: this.$t("serial_no"),
                },
                {
                    dataField: "INVOICE_DATE",
                    caption: this.$t("invoice_date"),
                    dataType: 'date'
                },
                {
                    dataField: "INVOICE_NO",
                    caption: this.$t("invoice_no"),
                },
                {
                    dataField: "VAT_RATE",
                    caption: this.$t("tax_rate"),
                    lookup: {
                        displayExpr: "NAME",
                        valueExpr: "CODE",
                        dataSource: this.vatList,
                    },
                    setCellValue: function (newData, value, currentRowData) {
                        newData.VAT_RATE = value;
                        const l_vat = self.vatList.find(x => x.CODE == value);
                        var l_val_3 = l_vat.VAL3;
                        newData.TRANS_AMT_VAT = Math.round(Number(l_val_3) / 100 * currentRowData.TRANS_AMT, 2);
                        newData.BOOKS_AMT_VAT = Math.round(newData.TRANS_AMT_VAT * Number((self.mstData.TR_RATE / self.mstData.BK_RATE)), self.precision);
                        newData.TRANS_TOTAL = Math.round(Number(currentRowData.TRANS_AMT) + Number(newData.TRANS_AMT_VAT), 2);
                        newData.BOOKS_TOTAL = Math.round(Number(currentRowData.BOOKS_AMT) + Number(newData.BOOKS_AMT_VAT), 2);
                    },
                },
                {
                    dataField: "TRANS_AMT",
                    caption: this.$t("trans_amt"),
                    allowEditing: true,
                    dataType: "number",
                    formatFloat: 2,
                    setCellValue: function (newData, value, currentRowData) {
                        const l_vat = self.vatList.find(x => x.CODE == currentRowData.VAT_RATE);
                        var l_val_3 = l_vat.VAL3;
                        newData.TRANS_AMT = Number(value);
                        newData.BOOKS_AMT = Number(newData.TRANS_AMT) * Number((self.mstData.TR_RATE / self.mstData.BK_RATE));
                        newData.TRANS_AMT_VAT = Math.round((Number(l_val_3) / 100) * Number(newData.TRANS_AMT), 2);
                        newData.BOOKS_AMT_VAT = Math.round(Number(newData.TRANS_AMT_VAT) * Number((self.mstData.TR_RATE / self.mstData.BK_RATE)), self.precision);
                        newData.TRANS_TOTAL = Math.round(Number(newData.TRANS_AMT) + Number(newData.TRANS_AMT_VAT), 2);
                        newData.BOOKS_TOTAL = Math.round(Number(newData.BOOKS_AMT) + Number(newData.BOOKS_AMT_VAT), self.precision);
                    },
                },
                {
                    dataField: "BOOKS_AMT",
                    caption: this.$t("books_amt"),
                    allowEditing: true,
                    dataType: "number",
                    formatFloat: 0,
                },
                {
                    dataField: "TRANS_AMT_VAT",
                    caption: this.$t("vat_amt_tr"),
                    allowEditing: true,
                    dataType: "number",
                    formatFloat: 2, 
                    setCellValue: function (newData, value, currentRowData) {
                        newData.TRANS_AMT_VAT = Number(value);
                        newData.BOOKS_AMT_VAT = Math.round(Number(newData.TRANS_AMT_VAT) * Number((self.mstData.TR_RATE / self.mstData.BK_RATE)), self.precision);
                        newData.TRANS_TOTAL = Math.round(Number(currentRowData.TRANS_AMT) + Number(newData.TRANS_AMT_VAT), 2);
                        newData.BOOKS_TOTAL = Math.round(Number(currentRowData.BOOKS_AMT) + Number(newData.BOOKS_AMT_VAT), self.precision);
                    },
                },
                {
                    dataField: "BOOKS_AMT_VAT",
                    caption: this.$t("vat_amt_bk"),
                    allowEditing: true,
                    dataType: "number",
                    formatFloat: 0, 
                    setCellValue: function (newData, value, currentRowData) {
                        newData.BOOKS_AMT_VAT = Number(value);
                        newData.TRANS_TOTAL = Math.round(Number(currentRowData.TRANS_AMT) + Number(currentRowData.TRANS_AMT_VAT), 2);
                        newData.BOOKS_TOTAL = Math.round(Number(currentRowData.BOOKS_AMT) + Number(newData.BOOKS_AMT_VAT), self.precision);
                    },
                },
                {
                    dataField: "TRANS_TOTAL",
                    caption: this.$t("total_tr"),
                    allowEditing: false,
                    dataType: "number",
                    formatFloat: 2,
                },
                {
                    dataField: "BOOKS_TOTAL",
                    caption: this.$t("total_bk"),
                    allowEditing: false,
                    dataType: "number",
                    formatFloat: 0,
                },
                {
                    dataField: "AC_CD",
                    caption: this.$t("ac_cd"),
                    allowEditing: false,
                    cellTemplate: "popup",
                },
                {
                    dataField: "AC_NM",
                    caption: this.$t("ac_nm"),
                    allowEditing: false,
                    cellTemplate: "popup",
                },
                {
                    dataField: "VAT_AC_CD",
                    caption: this.$t("ac_cd_vat"),
                    allowEditing: false,
                    cellTemplate: "popup",
                },
                {
                    dataField: "VAT_AC_NM",
                    caption: this.$t("ac_nm_vat"),
                    allowEditing: false,
                    cellTemplate: "popup",
                },
            ];
            return head1;
        },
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
    },
    methods: {
        onAddNewAP() {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }

            if (this.mstData.TR_STATUS == "N") {
                this.onSave();
            }
            this.$refs.grdAP.addRowStruct({
                ROW_NUM: this.$refs.grdAP.getDataSource().length + 1,
                PK: "",
                TAC_ALLEXP_ACCRUE_PK: this.mstData.PK,
                TCO_BUSPARTNER_PK: this.mstData.VENDOR_PK,
                PARTNER_NAME: this.mstData.VENDOR_NM,
                TCO_BUSPARTNER_PK_AP: this.mstData.AP_PK,
                AP_NM: this.mstData.AP_NM,
                AC_CD: this.initAccList[0].AC_CD,
                AC_NM: this.initAccList[0].AC_NM,
                TAC_ABACCTCODE_PK: this.initAccList[0].TAC_ABACCTCODE_PK,
                CCY: this.mstData.TR_CCY,
                TR_RATE: this.mstData.TR_RATE,
                BK_RATE: this.mstData.BK_RATE,
                TRANS_AMT: 0,
                BOOKS_AMT: 0,
                TRANS_AMT_VAT: 0,
                BOOKS_AMT_VAT: 0,
                REMARK: this.mstData.REMARK,
                REMARK2: this.mstData.REMARK2,
                REMARK3: "",
                VAT_REMARK: this.mstData.VAT_REMARK,
                VAT_REMARK2: this.mstData.VAT_REMARK2,
                VAT_RATE: this.mstData.VAT_RATE,
                SERIAL_NO: "",
                INVOICE_DATE: "",
                INVOICE_NO: "",
                FEE_TYPE: this.mstData.FEE_TYPE,
                VAT_AC_CD: this.initAccList[0].VAT_AC_CD,
                VAT_AC_NM: this.initAccList[0].VAT_AC_NM,
                TAC_ABACCTCODE_PK_VAT: this.initAccList[0].TAC_ABACCTCODE_PK_VAT,

            });

        },
        onSaveAP() {
            if (this.mstData.TR_STATUS == "N") {
                this.onSave();
            }
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            for (let i = 0; i < this.$refs.grdAP.getDataSource().length; i++) {
                if (this.$refs.grdAP.getDataSource()[i].TAC_ABACCTCODE_PK == "" || this.$refs.grdAP.getDataSource()[i].TAC_ABACCTCODE_PK == null) {
                    return this.showNotification(
                        "warning",
                        this.$t("please_input_account"),
                        "",
                        5000
                    );
                }
                console.log(this.$refs.grdAP.getDataSource()[i]);
                if (this.$refs.grdAP.getDataSource()[i].VAT_RATE != "01" && this.$refs.grdAP.getDataSource()[i].TAC_ABACCTCODE_PK_VAT == "" || this.$refs.grdAP.getDataSource()[i].TAC_ABACCTCODE_PK_VAT == null) {
                    return this.showNotification(
                        "warning",
                        this.$t("please_input_account_vat"),
                        "",
                        5000
                    );
                }
            }
            this.$refs.grdAP.saveData();
            this.On_Sum_AP();
        },
        onDeleteAP() {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            this.$refs.grdAP.deleteRows();
            this.On_Sum_AP();
        },
        onAddNewD() {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }

            if (this.mstData.TR_STATUS == "N") {
                this.onSave();
            }

            if (this.selectedTab == "tabControl") {
                this.action = '';
                this.dialogTitle = this.$t("control_item");
                this.codeLabel = this.$t("item_name");
                this.nameLabel = this.$t("item_name_local");
                this.dynamicHeader = this.BuildDynamicHeader("TAC_ABITEM");
                this.procedure = "ac_sel_6050040_ctl_item_popup";
                this.moreParas = null;
                this.autoSearch = true;
                this.multiSelectMode = true;
                this.$refs.refDynamicDialog.dialogIsShow = true;
            } else if (this.selectedTab == "tabItem") {
                if (this.lstGetData == "ED") {
                    this.dialogTitle = this.$t("control_item");
                    this.codeLabel = this.$t("item_name");
                    this.nameLabel = this.$t("item_name_local");
                    this.dynamicHeader = this.BuildDynamicHeader("TAC_ABITEM");
                    this.procedure = "ac_sel_6050040_ctl_item_popup";
                    this.moreParas = [];
                    this.autoSearch = true;
                    this.multiSelectMode = true;
                    this.$refs.refDynamicDialog.dialogIsShow = true;
                } else if (this.lstGetData == "OAP") {
                    /*console.log("ED: "+ this.lstGetData );
                    this.dialogTitle = this.$t("free_item");
                    this.codeLabel = this.$t("item_name");
                    this.nameLabel = this.$t("item_name_local");
                    this.dynamicHeader = this.BuildDynamicHeader("TAC_ABITEM");
                    this.procedure = "AC_LST_FREEITEM_DIALOG";
                    this.moreParas = ['ITEMGRP',this.mstData.TCO_COMPANY_PK,this.user.PK];
                    this.autoSearch = true;*/
                    this.multiSelectMode = true;
                    this.$refs.refGetAPOtherDialog.dialogIsShow = true;
                } else if (this.lstGetData == "AP") {
                    this.multiSelectMode = true;
                    this.$refs.refGetAPDialog.dialogIsShow = true;
                }
            }
        },
        onSaveD() {
            if (this.mstData.TR_STATUS == "N") {
                this.onSave();
            }
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            for (let i = 0; i < this.$refs.grdItem.getDataSource().length; i++) {
                if (this.$refs.grdItem.getDataSource()[i].TAC_ABACCTCODE_PK == "" || this.$refs.grdItem.getDataSource()[i].TAC_ABACCTCODE_PK == null) {
                    return this.showNotification(
                        "warning",
                        this.$t("please_input_account"),
                        "",
                        5000
                    );
                }
            }
            if (this.selectedTab == "tabControl") {
                this.$refs.grdControl.saveData();
            } else if (this.selectedTab == "tabItem") {
                this.$refs.grdItem.saveData();
                this.On_Sum();
            }
        },
        onDeleteD() {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            this.$refs.grdAP.deleteRows();
            if (this.selectedTab == "tabControl") {
                this.$refs.grdControl.deleteRows();
            } else if (this.selectedTab == "tabItem") {
                this.$refs.grdItem.deleteRows();
                this.On_Sum();
            }
        },
        cellDblClickAP(row) {
            this.aPClickRow = row;
            this.multiSelectMode = false;
            if (row.column.dataField == "AC_CD" || row.column.dataField == "VAT_AC_CD") {
                this.action = 'grdAP_Acc';
                this.$refs.accountDialog.dialogIsShow = true;
            }
            if (row.column.dataField == "PARTNER_NAME" || row.column.dataField == "AP_NM") {
                this.partnerDialogType = 'grdAP_Partner';
                this.$refs.partnerDialog.dialogIsShow = true;
            }
        },
        cellDblClickItem(row) {
            this.itemClickRow = row;
            this.multiSelectMode = false;
            if (
                row.column.dataField == "AC_CD" ||
                row.column.dataField == "VAT_AC_CD"
            ) {
                this.action = '';
                this.$refs.accountDialog.dialogIsShow = true;
            } else if (row.column.dataField == "PL_CD") {
                this.$refs.refPLCenter.dialogIsShow = true;
            } else if (row.column.dataField == "WAREHOUSE") {
                console.log('warehouse');
                this.$refs.warehouseDialog.dialogIsShow = true;
            }
        },
        async getBizPlaceList() {
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V3',
                para: [this.mstData.TCO_COMPANY_PK, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.mstData.TCO_BUSPLACE_PK = this.bizPlaceList[0].PK;
                this.selectBizPlace = this.bizPlaceList[0].PK;
            };
        },
        FormatCalculate(ccy, pnum) {
            var rValue = 0;
            if (ccy == "VND") {
                rValue = Math.round(Number(pnum));
            } else {
                rValue = Math.round(Number(pnum) * 100) / 100;
            }
            return rValue;
        },
        // async ChangeTransAmt(){
        //   console.log("chang :" + this.mstData.TRANS_AMT);
        //    this.OnDivideFeeAmount(this.mstData.TRANS_AMT);
        // },
        OnChangTrans(val) {
            var v_trans_fee = val;
            if (v_trans_fee == undefined || v_trans_fee === "" || v_trans_fee === null || v_trans_fee === "undefined") {
                this.mstData.BOOKS_AMT = 0;
                this.mstData.BOOKS_AMT_VAT = 0;
            } else {

                var v_tr_rate = 0;
                var v_bk_rate = 0;
                var v_books_fee = 0;
                var v_vat_rate = 0;
                v_vat_rate = this.mstData.VAT_RATE;
                const l_vat = this.vatList.find(x => x.CODE == v_vat_rate);
                var l_val_3 = l_vat.VAL3;
                v_tr_rate = this.mstData.TR_RATE;
                v_bk_rate = this.mstData.BK_RATE;
                v_books_fee = v_trans_fee * v_tr_rate / v_bk_rate;
                v_books_fee = this.FormatCalculate(this.txtBookCCY, v_books_fee);
                this.mstData.BOOKS_AMT = v_books_fee;
                this.mstData.BOOKS_AMT_VAT = Math.round((v_trans_fee * v_tr_rate / v_bk_rate) * l_val_3 / 100, this.precision);
                var v_vat_trans_amt = 0;
                if (v_vat_rate != "01" && v_vat_rate != "NO" && v_vat_rate != "NO01" && v_vat_rate != "NONE") {
                    if (this.transCCYList != "VND") {
                        v_vat_trans_amt = Math.round(v_trans_fee * Number(l_val_3) / 100 * 100) / 100; //Math.round(Number(this.mstData.TRANS_AMT) * Number(v_vat_rate) / 100 * 100) / 100 ; 
                    } else {
                        v_vat_trans_amt = Math.round(v_trans_fee * Number(l_val_3) / 100); //Math.round(Number(this.mstData.TRANS_AMT) * Number(v_vat_rate) / 100) ;
                    }

                    v_vat_trans_amt = this.FormatCalculate(this.txtBookCCY, v_vat_trans_amt);
                    this.mstData.TRANS_AMT_VAT = v_vat_trans_amt;
                } else {
                    this.mstData.TRANS_AMT_VAT = 0;
                }
                this.OnDivideFeeAmount()

            }
        },
        OnChangBooks(val) {
            var v_book_fee = val;
            if (v_book_fee == undefined || v_book_fee === "" || v_book_fee === null || v_book_fee === "undefined") {
                this.mstData.BOOKS_AMT = 0;
                this.mstData.BOOKS_AMT_VAT = 0;
            } else {
                var v_tr_rate = 0;
                var v_bk_rate = 0;
                var v_vat_rate = 0;
                v_vat_rate = this.mstData.VAT_RATE;
                const l_vat = this.vatList.find(x => x.CODE == v_vat_rate);
                var l_val_3 = l_vat.VAL3;
                v_tr_rate = this.mstData.TR_RATE;
                v_bk_rate = this.mstData.BK_RATE;
                this.mstData.BOOKS_AMT_VAT = Math.round(v_book_fee * l_val_3 / 100, this.precision);

            }
        },
        OnChangVATTrans_Book(val) {
            // var v_trans_fee = val;
            // if (v_trans_fee == 0 || v_trans_fee == undefined || v_trans_fee === "" || v_trans_fee === null || v_trans_fee === "undefined") {
            //     this.mstData.BOOKS_AMT_VAT = 0;
            // } else {
            //     var v_tr_rate = 0;
            //     var v_bk_rate = 0;
            //     var v_books_fee = 0;
            //     var vat_rate = 0;
            //     vat_rate = this.mstData.VAT_RATE;
            //     v_tr_rate = this.mstData.TR_RATE;
            //     v_bk_rate = this.mstData.BK_RATE;
            //     v_books_fee = v_trans_fee * v_tr_rate / v_bk_rate;
            //     v_books_fee = this.FormatCalculate(this.txtBookCCY, v_books_fee);
            //     this.mstData.BOOKS_AMT_VAT = v_books_fee;
            // }
        },
        onSelectionChangeItem(){
            this.OnDivideFeeAmount();
        }, 
        OnDivideFeeAmount() {
            if (this.lstGetDivAmt == '01'){
                var i;
                var l_tr_amt_fee = 0,
                    l_bk_amt_fee = 0;
                var l_tr_amt_allct = 0,
                    l_bk_amt_allct = 0,
                    l_net_tr_amt_total = 0,
                    l_net_bk_amt = 0,
                    l_net_tr_amt = 0;
                l_tr_amt_fee = this.mstData.TRANS_AMT; //this.mstData.TR_RATE;
                l_bk_amt_fee = this.mstData.TRANS_AMT; //this.mstData.BK_RATE; 

                var l_sub_tr_amt = 0,
                    l_sub_bk_amt = 0;
                l_net_tr_amt_total = 0;
                var objitem = this.$refs.grdItem.getDataSource();
                objitem.forEach(item => {
                    l_net_tr_amt_total += Number(item.NET_TRANS_AMT);
                });

                for (i = 0; i < this.$refs.grdItem.getDataSource().length; i++) {
                    var item = this.$refs.grdItem.getDataSource()[i];
                    l_net_bk_amt = Number(item.NET_TRANS_AMT * this.mstData.TR_RATE / this.mstData.BK_RATE);
                    if (i == this.$refs.grdItem.getDataSource().length - 1) {
                        l_tr_amt_allct = l_tr_amt_fee - l_sub_tr_amt;
                        l_bk_amt_allct = l_bk_amt_fee - l_sub_bk_amt;
                    } else {
                        l_net_tr_amt = Number(item.NET_TRANS_AMT);
                        l_tr_amt_allct = Number(l_tr_amt_fee * l_net_tr_amt / l_net_tr_amt_total);

                        if (this.mstData.TR_CCY == "VND")
                            l_tr_amt_allct = Math.round(l_tr_amt_allct);
                        else
                            l_tr_amt_allct = Math.round(l_tr_amt_allct * 100) / 100;
                        l_sub_tr_amt += l_tr_amt_allct;
                        l_bk_amt_allct = Number(l_bk_amt_fee * l_net_tr_amt / l_net_tr_amt_total);
                        if (this.txtBookCCY == "VND")
                            l_bk_amt_allct = Math.round(l_bk_amt_allct);
                        else
                            l_bk_amt_allct = Math.round(l_bk_amt_allct * 100) / 100;
                        l_sub_bk_amt += l_bk_amt_allct;
                    }
                    this.$refs.grdItem.setCellValue("NET_BOOKS_AMT", l_net_bk_amt, item.PK);
                    this.$refs.grdItem.setCellValue("TRANS_AMT_ALLOCATE", l_tr_amt_allct, item.PK);
                    this.$refs.grdItem.setCellValue("BOOKS_AMT_ALLOCATE", l_bk_amt_allct, item.PK);
                }
            }
            if(this.lstGetDivAmt == '02'){
                var i;
                var l_tr_amt_fee = 0,
                    l_bk_amt_fee = 0;
                var l_tr_amt_allct = 0,
                    l_bk_amt_allct = 0,
                    l_qty_total = 0,
                    l_net_bk_amt = 0,
                    l_qty = 0;
                l_tr_amt_fee = this.mstData.TRANS_AMT; //this.mstData.TR_RATE;
                l_bk_amt_fee = this.mstData.TRANS_AMT; //this.mstData.BK_RATE; 

                var l_sub_tr_amt = 0,
                    l_sub_bk_amt = 0;
                    l_qty_total = 0;
                var objitem = this.$refs.grdItem.getDataSource();
                objitem.forEach(item => {
                    l_qty_total += Number(item.QTY);
                });

                for (i = 0; i < this.$refs.grdItem.getDataSource().length; i++) {
                    var item = this.$refs.grdItem.getDataSource()[i];
                    if (i == this.$refs.grdItem.getDataSource().length - 1) {
                        l_tr_amt_allct = l_tr_amt_fee - l_sub_tr_amt;
                        l_bk_amt_allct = l_bk_amt_fee - l_sub_bk_amt;
                    } else {
                        l_qty = Number(item.QTY);
                        l_tr_amt_allct = Number(l_tr_amt_fee * l_qty / l_qty_total);

                        if (this.mstData.TR_CCY == "VND")
                            l_tr_amt_allct = Math.round(l_tr_amt_allct);
                        else
                            l_tr_amt_allct = Math.round(l_tr_amt_allct * 100) / 100;
                        l_sub_tr_amt += l_tr_amt_allct;
                        l_bk_amt_allct = Number(l_bk_amt_fee * l_qty / l_qty_total);
                        if (this.txtBookCCY == "VND")
                            l_bk_amt_allct = Math.round(l_bk_amt_allct);
                        else
                            l_bk_amt_allct = Math.round(l_bk_amt_allct * 100) / 100;
                        l_sub_bk_amt += l_bk_amt_allct;
                    }
                    this.$refs.grdItem.setCellValue("TRANS_AMT_ALLOCATE", l_tr_amt_allct, item.PK);
                    this.$refs.grdItem.setCellValue("BOOKS_AMT_ALLOCATE", l_bk_amt_allct, item.PK);
                }
            }
            
            this.On_Sum()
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
        onChangeCCY(newData, value, currentRowData) {
            const ex_rate = this.getExchangeRate(value);
            if (ex_rate > 0 && ex_rate != undefined) {
                newData.CCY = value;
                newData.TR_RATE = ex_rate;
                newData.BK_AMT = Math.round(
                    (currentRowData.TR_AMT * newData.TR_RATE) / currentRowData.BK_EX_RATE,
                    2
                );
            } else {
                this.showNotification(
                    "danger",
                    this.$t("not_found_ex_rate") + "[" + value + "]",
                    "",
                    3000
                );
            }
        },
        initPara() {
            this.mstParas = [
                "_rowstatus",
                "PK",
                "TCO_COMPANY_PK",
                "VOUCHER_TYPE",
                "VOUCHER_NO",
                "TAC_HGTRH_PK",
                "INVOICE_NO",
                "TR_DATE",
                "VENDOR_PK",
                "AP_PK",
                "TAC_ABACCTCODE_PK",
                "BK_RATE",
                "TR_CCY",
                "TR_RATE",
                "TRANS_AMT",
                "BOOKS_AMT",
                "REMARK",
                "REMARK2",
                "TRANS_AMT_VAT",
                "BOOKS_AMT_VAT",
                "VAT_REMARK",
                "VAT_REMARK2",
                "TAC_ABTRTYPE_PK",
                "INVOICE_DATE",
                "SERIAL_NO",
                "VAT_RATE",
                "FEE_TYPE",
                "TCO_BUSPLACE_PK",
                "AUTO_YN",
            ];
        },
        initMasterData() {
            this.mstData = {
                _rowstatus: "i",
                PK: "",
                TAC_HGTRH_PK: "",
                DESCRIPTION: "",
                DESCRIPTION_LOCAL: "",
                DESCRIPTION_FOREIGN: "",
                TR_ENCLOSE: "",
                VENDOR_NM: "",
                VENDOR_PK: "",
                DELIVERY_NM: "",
                DELIVERY_PK: "",
                AP_NM: "",
                AP_PK: "",
                PAYTO_NM: "",
                PAYTO_PK: "",
                CUSTOM_NAME: "",
                CUSTOM_PK: "",
                BK_RATE: this.txtBookExRate,
                VAT_EX_RATE: this.txtVatExRate,
                TR_CCY: this.txtBookCCY,
                TR_RATE: this.mstData.TR_RATE,
                AC_NM: this.initParaList[0].AC_CD + " - " + this.initParaList[0].AC_NM,
                TAC_ABACCTCODE_PK: this.initParaList[0].TAC_ABACCTCODE_PK,
                TCO_COMPANY_PK: this.selectedCompany,
                AUTO_YN: "Y",
                TRANS_NAME: this.initParaList.length ?
                    this.initParaList[0].TR_TYPE + " - " + this.initParaList[0].TR_TPNM : "",
                TAC_ABTRTYPE_PK: this.initParaList.length ?
                    this.initParaList[0].PK : "",
                TR_STATUS: "N",
                FEE_TYPE: this.selectedFeeType,
                VOUCHER_NO: "",
                VOUCHER_TYPE: this.selectedSearchVoucher,
                DUE_DATE: "",
                INVOICE_DATE: "",
                TR_DATE: this._CurrentDate(),
                INVOICE_NO: "",
                SERIAL_NO: "",
                VAT_RATE: "10",
                TCO_BUSPLACE_PK: this.selectBizPlace,
                TRANS_AMT: 0,
                BOOKS_AMT: 0,
                TRANS_AMT_VAT: 0,
                BOOKS_AMT_VAT: 0,
            };
            if (this.$refs.grdControl)
                this.$refs.grdControl.Clear();
            if (this.$refs.grdItem)
                this.$refs.grdItem.Clear();
            this.$refs.grdAP.Clear();
            // this.On_Sum_AP();

        },
        onAddNew() {
            this.initMasterData();
        },
        async onSave() {
            if (!this.$refs.entryForm.validate()) {
                return this.showNotification(
                    "warning",
                    this.$t("please_input_required_fields", "common"),
                    ""
                );
            }
            if (this.mstData.AUTO_YN == "N" && this.mstData.VOUCHER_NO == '') {
                return this.showNotification(
                    "danger",
                    this.$t("please_input_voucher_no"),
                    "",
                    4000
                );
            }
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("slip_was_confirmed_or_approved_cannot_change"),
                    "",
                    4000
                );
            }
            if (this.mstData._rowstatus != "i" && this.mstData._rowstatus != "d") {
                this.mstData._rowstatus = "u";
                this.$refs.grdItem.saveData();
            }

            const dso = {
                type: "control",
                selpro: "AC_SEL_6050105_EXP_ACCRUE",
                updpro: "AC_UPD_6050105_EXP_ACCRUE",
                para: [this.mstData.PK],
                elname: this.mstParas,
                data: this.mstData,
            };
            let row = await this._dsoCall(dso, "update", false);
            if (row) {
                this.mstData = {
                    ...row
                };
                await this.$refs.grdLeft.loadData();
                this.$refs.grdAP.loadData();
                this.$refs.grdItem.loadData();
                if (this.mstData.PK > 0 && this.$refs.grdControl) {
                    this.$refs.grdControl.loadData();
                    this.$refs.grdControl.loadData();
                    this.$refs.grdControl.loadData();
                }
            }
        },
        async On_Click() {
            this.$refs.refFreeItemDialog.dialogIsShow = true;
        },
        callBackFreeItem(item) {
            item.forEach((e) => {
                this.$refs.grdItem.addRowStruct({
                    REF_NO: '',
                    ITEM_CODE: e.ITEM_CODE,
                    ITEM_NAME: e.ITEM_NAME,
                    TCO_ITEM_PK: e.TLG_IT_ITEM_PK,
                    AC_CD: '',
                    AC_NM: '',
                    TAC_ABACCTCODE_PK: '',
                    TAC_ALLEXP_ACCRUE_PK: this.mstData.PK,
                    VAT_RATE: this.mstData.VAT_RATE,
                    NET_TRANS_AMT: '',
                    NET_BOOKS_AMT: '',
                    REMARK: this.mstData.REMARK, //e.REMARK,
                    REMARK2: this.mstData.REMARK2, //e.REMARK2,
                    PL_CD: '',
                    PL_NM: '',
                    TAC_ABPL_PK: '',
                    TLG_IN_WAREHOUSE_PK: '',
                    TAC_CRDAD_OTHER_PK: '',
                    TAC_CRDAD_PK: '',
                    TABLE_PK: '',
                    TABLE_NM: '',
                    WAREHOUSE: ''
                });
            });
        },
        async onDelete() {
            this.action = "delete";
            this.onCancel();
        },
        async onCancel_M() {
            this.action = "cancel";
            this.onCancel();
        },
        async onConfirm() {
            if (!this.mstData.PK) {
                return this.showNotification(
                    "warning",
                    this.$t("please_save_data_firstly"),
                    "",
                    5000
                );
            }
            this.action = "confirm";
            this.$refs.refConfirmDialog.showConfirm(
                this.$t("do_you_want_confirm_this_slip")
            );
        },
        async confirmMaster(p_item) {
            if (this.action == "confirm") {
                if (!this.mstData.PK) {
                    return this.showNotification(
                        "warning",
                        this.$t("please_save_data_firstly"),
                        "",
                        5000
                    );
                }
                const dso = {
                    type: "process",
                    updpro: "ac_pro_6050105_confirm_exp",
                    para: [this.mstData.PK, this.mstData.TCO_COMPANY_PK, "1", "DO"],
                };
                const result = await this._dsoCall(dso, "process", false);
                if (result != undefined && result[0].STATUS) {
                    this.showNotification(
                        "success",
                        this.$t(result[0].STATUS),
                        "",
                        5000
                    );
                    await this.$refs.grdLeft.loadData();
                    this.searchMaster(this.mstData.PK);

                }
            } else if (this.action == "cancel") {
                const dso = {
                    type: "process",
                    updpro: "ac_pro_6050105_cancel_exp",
                    para: [this.mstData.PK, this.mstData.TCO_COMPANY_PK, "1", this.user.PK, p_item],
                };
                const result = await this._dsoCall(dso, "process", false);
                if (result != undefined && result && result[0].STATUS) {
                    this.showNotification(
                        "success",
                        this.$t(result[0].STATUS),
                        "",
                        5000
                    );
                    this.searchMaster(this.mstData.PK);
                    await this.$refs.grdLeft.loadData();
                }
            } else if (this.action == "copy") {
                const dso = {
                    type: "process",
                    updpro: "AC_PRO_6050105_ACCRUE_COPY",
                    para: [this.mstData.PK],
                };
                const result = await this._dsoCall(dso, "process", false);
                if (result != undefined && result && result[0].PK > 0) {
                    this.showNotification(
                        "success",
                        this.$t("copy_sucessfull"),
                        "",
                        5000
                    );
                    this.searchMaster(result[0].PK);
                    this.$refs.grdControl.saveData();
                }
            } else if (this.action == "replicate") {
                const dso = {
                    type: "process",
                    updpro: "AC_PRO_6050105_REPLICATE_EXP",
                    para: [this.mstData.PK],
                };
                const result = await this._dsoCall(dso, "process", false);
                if (result != undefined && result && result[0].PK > 0) {
                    this.showNotification(
                        "success",
                        this.$t("replicate_sucessfull"),
                        "",
                        5000
                    );
                    this.searchMaster(result[0].PK);
                }
            } else if (this.action == "delete") {
                this.mstData._rowstatus = "d";
                const dso = {
                    type: "control",
                    selpro: "AC_SEL_6050105_EXP_ACCRUE",
                    updpro: "AC_UPD_6050105_EXP_ACCRUE",
                    para: [this.mstData.PK],
                    elname: this.mstParas,
                    data: this.mstData,
                };
                let row = await this._dsoCall(dso, "update", false);
                this.initMasterData();
                await this.$refs.grdLeft.loadData();
                /*if (row) {
                  this.mstData = { ...row };
                  if (this.mstData.PK > 0 && this.$refs.grdControl) {
                    this.$refs.grdControl.loadData(); 
                  }
                }*/
            }
        },
        async onCancel() {
            if (this.action == "cancel") {
                if (this.mstData.TR_STATUS == "0") {
                    return this.showNotification(
                        "warning",
                        this.$t("cannot_cancel_slip_approved"),
                        "",
                        5000
                    );
                }
                this.action = "cancel";
                this.$refs.refConfirmDialog.showConfirm(
                    this.$t("do_you_want_cancel_this_slip"),
                    "warning",
                    true
                );
            } else if (this.action == "delete") {
                if (this.mstData.TR_STATUS == "0") {
                    return this.showNotification(
                        "warning",
                        this.$t("cannot_delete_slip_approved"),
                        "",
                        5000
                    );
                }
                this.action = "delete";
                this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_delete_this_slip"), "warning", true);
            }
        },
        async onReplicate() {
            if (!this.mstData.PK) {
                return this.showNotification(
                    "warning",
                    this.$t("please_save_data_firstly"),
                    "",
                    5000
                );
            }
            this.action = "replicate";
            this.$refs.refConfirmDialog.showConfirm(
                this.$t("do_you_want_confirm_this_slip")
            );
            // this.onCopy();
        },
        async onCopy() {
            if (!this.mstData.PK) {
                return this.showNotification(
                    "warning",
                    this.$t("please_save_data_firstly"),
                    "",
                    5000
                );
            }
            this.action = "copy";
            this.$refs.refConfirmDialog.showConfirm(
                this.$t("do_you_want_copy_this_slip")
            );
        },
        validateControl() {
            for (let i = 0; i < this.ctlList.length; i++)
                if (this.ctlList[i].MANDATORY_YN == "Y" && !this.ctlList[i].ITEM_CODE) {
                    this.showNotification(
                        "danger",
                        `Field ${this.$t("item_code")} at row ${
              this.ctlList[i].ITEM_ALIAS
            } must not empty!`,
                        "",
                        10000
                    );
                    return false;
                }
            return true;
        },
        //display tab
        onDisplayTab() {
            this.showContract = this.showContract ? false : true;
            this.myIcon = !this.showContract ? "up" : "down";
        },
        async onCellClickGridLeft(item) {
            //alert(item.PK);
            await this.searchMaster(item.PK);
            this.On_Sum();
            //this.On_Sum_AP();
        },
        cellDblClickControl(row) {
            this.selectedRow = {
                ...row
            };
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            if (this.selectedRow.data.ITEM_NM == "DEPOSIT ACCOUNT NO") {
                this.action = 'deposit_account_no';
                this.dynamicHeader = this.BuildDynamicHeader("TAC_ABDEPOMT");
                this.dialogTitle = this.$t("bank_deposit", "common");
                this.codeLabel = this.$t("bank_id", "common");
                this.nameLabel = this.$t("bank_name", "common");
                this.procedure = "ac_sel_tac_abdepomt_dialog";
                this.moreParas = [
                    '',
                    this.mstData.TR_CCY
                ];
                this.autoSearch = true;
                this.$refs.refDynamicDialog.dialogIsShow = true;
            }
            // if (row.column.dataField == "ITEM") {
            //     this.dialogTitle = this.$t("control_item");
            //     this.codeLabel = this.$t("item_name");
            //     this.nameLabel = this.$t("item_name_local");
            //     this.dynamicHeader = this.BuildDynamicHeader("TAC_ABITEM");
            //     this.procedure = "ac_sel_6050040_ctl_item_popup";
            //     this.moreParas = null;
            //     this.autoSearch = true;
            //     this.multiSelectMode = false;
            //     this.$refs.refDynamicDialog.dialogIsShow = true;
            // }
        },
        async leftSearch() {
            if (this.$refs.grdLeft != undefined) {
                await this.$refs.grdLeft.loadData();
            }
        },
        toggleLeft() {
            this.showLeft = this.showLeft ? false : true;
            this.leftCols = !this.showLeft ? 0 : 3;
            this.btnIconType = !this.showLeft ? "skip_next" : "skip_prev";
        },
        onRowPrepared(e) {
            if (e.rowType == "data") {
                //e.rowElement.style.backgroundColor = e.data.COLOR_CD;
            }
        },
        onRowPreparedCtl(e) {
            if (e.rowType == "data") {
                if (e.data.MANDATORY_YN == "Y") {
                    e.rowElement.style.fontWeight = "bold";
                }
            }
        },
        openAccountDialog(action) {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            this.action = action;
            this.$refs.accountDialog.dialogIsShow = true;
        },
        openPartnerDialog(type) {
            if (
                this.mstData.TR_STATUS != "1" &&
                this.mstData.TR_STATUS != "N" &&
                type != "search_supplier"
            ) {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            this.partnerDialogType = type;
            this.$refs.partnerDialog.dialogIsShow = true;
        },
        getExchangeRate(p_ccy) {
            for (let i = 0; i < this.exchangeRateList.length; i++) {
                if (this.exchangeRateList[i].CCY == p_ccy) {
                    return this.exchangeRateList[i].TTM_RATE;
                }
            }
        },
        mappingAccount(item) {
            if (this.action == "ap-account") {
                this.mstData.AC_NM = item.AC_CD + " - " + item.AC_NM;
                this.mstData.TAC_ABACCTCODE_PK = item.PK;
            } else if (this.action == 'grdAP_Acc') {
                if (this.aPClickRow.column.dataField == "AC_CD") {
                    this.$refs.grdAP.setCellValue(
                        "AC_CD",
                        item.AC_CD,
                        this.aPClickRow.data.PK
                    );
                    this.$refs.grdAP.setCellValue(
                        "AC_NM",
                        item.AC_NM,
                        this.aPClickRow.data.PK
                    );
                    this.$refs.grdAP.setCellValue(
                        "TAC_ABACCTCODE_PK",
                        item.PK,
                        this.aPClickRow.data.PK
                    );

                    this.$refs.grdAP.setValueColumnIfNull("AC_CD", item.AC_CD);
                    this.$refs.grdAP.setValueColumnIfNull("AC_NM", item.AC_NM);
                    this.$refs.grdAP.setValueColumnIfNull("TAC_ABACCTCODE_PK", item.PK);
                } else if (this.aPClickRow.column.dataField == "VAT_AC_CD") {
                    this.$refs.grdAP.setCellValue(
                        "VAT_AC_CD",
                        item.AC_CD,
                        this.aPClickRow.data.PK
                    );
                    this.$refs.grdAP.setCellValue(
                        "VAT_AC_NM",
                        item.AC_NM,
                        this.aPClickRow.data.PK
                    );
                    this.$refs.grdAP.setCellValue(
                        "TAC_ABACCTCODE_PK_VAT",
                        item.PK,
                        this.aPClickRow.data.PK
                    );

                    this.$refs.grdAP.setValueColumnIfNull("VAT_AC_CD", item.AC_CD);
                    this.$refs.grdAP.setValueColumnIfNull("VAT_AC_NM", item.AC_NM);
                    this.$refs.grdAP.setValueColumnIfNull(
                        "TAC_ABACCTCODE_PK_VAT",
                        item.PK
                    );
                }

            } else {
                this.action = "";
                if (this.itemClickRow.column.dataField == "AC_CD") {
                    this.$refs.grdItem.setCellValue(
                        "AC_CD",
                        item.AC_CD,
                        this.itemClickRow.data.PK
                    );
                    this.$refs.grdItem.setCellValue(
                        "AC_NM",
                        item.AC_NM,
                        this.itemClickRow.data.PK
                    );
                    this.$refs.grdItem.setCellValue(
                        "TAC_ABACCTCODE_PK",
                        item.PK,
                        this.itemClickRow.data.PK
                    );

                    this.$refs.grdItem.setValueColumnIfNull("AC_CD", item.AC_CD);
                    this.$refs.grdItem.setValueColumnIfNull("AC_NM", item.AC_NM);
                    this.$refs.grdItem.setValueColumnIfNull("TAC_ABACCTCODE_PK", item.PK);
                } else if (this.itemClickRow.column.dataField == "VAT_AC_CD") {
                    this.$refs.grdItem.setCellValue(
                        "VAT_AC_CD",
                        item.AC_CD,
                        this.itemClickRow.data.PK
                    );
                    this.$refs.grdItem.setCellValue(
                        "VAT_AC_NM",
                        item.AC_NM,
                        this.itemClickRow.data.PK
                    );
                    this.$refs.grdItem.setCellValue(
                        "TAC_ABACCTCODE_PK_VAT",
                        item.PK,
                        this.itemClickRow.data.PK
                    );

                    this.$refs.grdItem.setValueColumnIfNull("VAT_AC_CD", item.AC_CD);
                    this.$refs.grdItem.setValueColumnIfNull("VAT_AC_NM", item.AC_NM);
                    this.$refs.grdItem.setValueColumnIfNull(
                        "TAC_ABACCTCODE_PK_VAT",
                        item.PK
                    );
                }
            }
        },
        mappingPartner(item) {
            if (this.partnerDialogType == "supplier") {
                this.mstData.VENDOR_NM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                this.mstData.VENDOR_PK = item.PK;
                this.mstData.AP_NM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                this.mstData.AP_PK = item.PK;
                this.mstData.PAYTO_NM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                this.mstData.PAYTO_PK = item.PK;
                this.mstData.DELIVERY_NM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                this.mstData.DELIVERY_PK = item.PK;
            } else if (this.partnerDialogType == "ap") {
                this.mstData.AP_NM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                this.mstData.AP_PK = item.PK;
            } else if (this.partnerDialogType == "paidto") {
                this.mstData.PAYTO_NM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                this.mstData.PAYTO_PK = item.PK;
            } else if (this.partnerDialogType == "deli") {
                this.mstData.DELIVERY_NM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                this.mstData.DELIVERY_PK = item.PK;
            } else if (this.partnerDialogType == "search_supplier") {
                this.txtSearchSuplier = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                this.searchSuplierPK = item.PK;
            } else if (this.partnerDialogType == "vat_custom_office") {
                this.mstData.CUSTOM_NAME = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                this.mstData.CUSTOM_PK = item.PK;
            } else if (this.partnerDialogType == 'grdAP_Partner') {
                if (this.aPClickRow.column.dataField == "PARTNER_NAME") {
                    this.$refs.grdAP.setCellValue(
                        "PARTNER_NAME",
                        item.PARTNER_ID + " - " + item.PARTNER_NAME,
                        this.aPClickRow.data.PK
                    );
                    this.$refs.grdAP.setCellValue(
                        "TCO_BUSPARTNER_PK",
                        item.PK,
                        this.aPClickRow.data.PK
                    );
                    this.$refs.grdAP.setValueColumnIfNull("PARTNER_NAME", item.PARTNER_ID + " - " + item.PARTNER_NAME);
                    this.$refs.grdAP.setValueColumnIfNull("TCO_BUSPARTNER_PK", item.PK);
                } else if (this.aPClickRow.column.dataField == "AP_NM") {
                    this.$refs.grdAP.setCellValue(
                        "AP_NM",
                        item.PARTNER_ID + " - " + item.PARTNER_NAME,
                        this.aPClickRow.data.PK
                    );
                    this.$refs.grdAP.setCellValue(
                        "TCO_BUSPARTNER_PK_AP",
                        item.PK,
                        this.aPClickRow.data.PK
                    );

                    this.$refs.grdAP.setValueColumnIfNull("AP_NM", item.PARTNER_ID + " - " + item.PARTNER_NAME);
                    this.$refs.grdAP.setValueColumnIfNull("TCO_BUSPARTNER_PK_AP", item.PK);
                }

            }
        },
        onGetDataWH(item) {
            this.$refs.grdItem.setCellValue(
                "WAREHOUSE",
                item.WH_ID + '' + item.WH_NAME,
                this.itemClickRow.data.PK
            );
            this.$refs.grdItem.setCellValue(
                "TLG_IN_WAREHOUSE_PK",
                item.PK,
                this.itemClickRow.data.PK
            );
            this.$refs.grdItem.setValueColumnIfNull("WAREHOUSE", item.WH_ID + '' + item.WH_NAME);
            this.$refs.grdItem.setValueColumnIfNull("TLG_IN_WAREHOUSE_PK", item.PK);

        },
        callBackPLCenter(item) {
            if (this.itemClickRow.column.dataField == "PL_CD") {
                this.$refs.grdItem.setCellValue(
                    "PL_CD",
                    item.CODE,
                    this.itemClickRow.data.PK
                );
                this.$refs.grdItem.setCellValue(
                    "PL_NM",
                    item.NAME,
                    this.itemClickRow.data.PK
                );
                this.$refs.grdItem.setCellValue(
                    "TAC_ABPL_PK",
                    item.PK,
                    this.itemClickRow.data.PK
                );

                this.$refs.grdItem.setValueColumnIfNull("PL_CD", item.CODE);
                this.$refs.grdItem.setValueColumnIfNull("PL_NM", item.NAME);
                this.$refs.grdItem.setValueColumnIfNull("TAC_ABPL_PK", item.PK);
            }
        },
        callBackDynamicDialog(item) {
            if (this.selectedTab == "tabControl") {
                if (this.action == "deposit_account_no") {
                    this.ctlList = this.$refs.grdControl.getDataSource();
                    const idx = this.ctlList.findIndex(
                        x => x.PK === this.selectedRow.data.PK
                    );
                    if (idx > -1) {
                        this.ctlList[idx].ITEM = item.NAME;
                        this.ctlList[idx].TABLE_NM = item.TABLE_NM;
                        this.ctlList[idx].ITEM_TABLE_PK = item.PK;
                        if (this.ctlList[idx]._rowstatus != "i") {
                            this.ctlList[idx]._rowstatus = "u";
                        }
                    }
                } else {
                    if (!this.multiSelectMode) {
                        this.$refs.grdControl.setCellValue(
                            "ITEM_NM",
                            item.CODE,
                            this.selectedRow.data.PK
                        );
                        this.$refs.grdControl.setCellValue(
                            "ITEM_LNM",
                            item.NAME,
                            this.selectedRow.data.PK
                        );
                        this.$refs.grdControl.setCellValue(
                            "TABLE_NM",
                            item.TABLE_NM,
                            this.selectedRow.data.PK
                        );
                        this.$refs.grdControl.setCellValue(
                            "ITEM_TABLE_PK",
                            item.PK,
                            this.selectedRow.data.PK
                        );
                        this.$refs.grdControl.setCellValue(
                            "TAC_ABITEM_PK",
                            item.PK,
                            this.selectedRow.data.PK
                        );
                    } else {
                        item.forEach((e) => {
                            this.$refs.grdControl.addRowStruct({
                                ITEM: "",
                                ITEM_NM: e.CODE,
                                ITEM_LNM: e.NAME,
                                TABLE_NM: e.TABLE_NM,
                                ITEM_TABLE_PK: e.PK,
                                TAC_ABITEM_PK: e.PK,
                                TAC_ALLEXP_ACCRUE_PK: this.mstData.PK,
                            });
                        });
                        this.$refs.grdControl.getDataGridViewControl().refresh();
                    }
                }

            } else if (this.selectedTab == "tabItem") {
                if (!this.multiSelectMode) {
                    this.$refs.grdItem.setCellValue(
                        "TAC_ABITEM_PK",
                        item.PK,
                        this.selectedRow.data.PK
                    );
                } else {
                    item.forEach((e) => {
                        this.$refs.grdItem.addRowStruct({
                            REF_NO: e.VOUCHERNO,
                            ITEM_CODE: e.ITEM_CODE,
                            ITEM_NAME: e.ITEM_NAME,
                            TCO_ITEM_PK: e.TCO_ITEM_PK,
														AC_CD: this.initAccList[0] ? this.initAccList[0].AC_CD : e.AC_CD_M,
                            AC_NM: this.initAccList[0] ? this.initAccList[0].AC_NM : e.AC_NM_M,
                            TAC_ABACCTCODE_PK: this.initAccList[0] ? this.initAccList[0].TAC_ABACCTCODE_PK : e.TAC_ABACCTCODE_M_PK,
                            TAC_ALLEXP_ACCRUE_PK: this.mstData.PK,
                            VAT_RATE: this.mstData.VAT_RATE,
                            QTY: e.AP_QTY,
                            NET_TRANS_AMT: e.AP_TRAMT,
                            NET_BOOKS_AMT: e.AP_TRFAMT,
                            REMARK: this.mstData.REMARK, //e.REMARK,
                            REMARK2: this.mstData.REMARK2, //e.REMARK2,
                            PL_CD: e.PL_CODE,
                            PL_NM: e.PL_NAME,
                            TAC_ABPL_PK: e.TAC_ABPL_PK,
                            TLG_IN_WAREHOUSE_PK: e.TIN_WAREHOUSE_PK,
                            TAC_CRDAD_OTHER_PK: e.PK,
                            TAC_CRDAD_PK: e.TAC_CRDAD_PK,
                            TABLE_PK: e.TABLE_PK,
                            TABLE_NM: e.TABLE_NM,
                            WAREHOUSE: e.WH_NAME,
                            //TAC_ALLEXP_ACCRUE_PK:  e.AC_CD,
                            //VAT_RATE:     e.AC_CD,
                            //AP_COST_YN:   e.AC_CD,

                        });
                        this.OnDivideFeeAmount();
                    });
                }
            }
        },

        async searchMaster(p_tac_bprvpv_pk) {
            const dso = {
                type: "control",
                selpro: "AC_SEL_6050105_EXP_ACCRUE",
                para: [p_tac_bprvpv_pk],
            };
            let row = await this._dsoCall(dso, "select", false);

            if (row) {
                this.mstData = {
                    ...row
                };

                await this.$refs.grdAP.loadData();
                await this.$refs.grdControl.loadData([p_tac_bprvpv_pk]);
                await this.$refs.grdItem.loadData();

            }
            this.On_Sum();
            //this.On_Sum_AP();
        },
        // async searchMasterSeq(p_tac_hgtrh_pk) {
        //     const dso = {
        //         type: "control",
        //         selpro: "AC_SEL_6050105_EXP_ACCRUE",
        //         para: [p_tac_hgtrh_pk],
        //     };
        //     let row = await this._dsoCall(dso, "select", false);

        //     if (row) {
        //         this.mstData = {
        //             ...row
        //         };
        //         await this.$refs.grdAP.loadData();
        //         await this.$refs.grdControl.loadData();
        //         await this.$refs.grdItem.loadData();

        //     }
        //      this.On_Sum();
        //      //this.On_Sum_AP();
        // },
        async onChangePDFExcel() {
            const cbo_ReportExcel = await this._getCommonCode('ACJS0030', '');
            var reportInfo = cbo_ReportExcel.find(x => x.CODE == "AP01");
            let reportType = (reportInfo.VAL8 == '' || reportInfo.VAL8 == 'null' || reportInfo.VAL8 == null ? '.xlsx' : reportInfo.VAL8); // report type
            this.btnReportIco = reportType == '.pdf' ? 'pdf' : 'excel';
            this.btnReportNM = reportType == '.pdf' ? this.$t('pdf') : this.$t('excel');
        },
        async print() {
            const lst_CIRCULARS = await this._getCommonCode("AC150001", "0");
            const CIRCULARS_info = lst_CIRCULARS[0].CODE;
            var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
            const cbo_ReportExcel = await this._getCommonCode('ACJS0030', '');
            var report_info = cbo_ReportExcel.find(x => x.CODE == "AP01");
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACJS0030";
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                return;
            }
            var param = [{
                P_RPT_ID: report_info.VAL1,
                P_RPT_URL: report_info.VAL2,
                P_RPT_FILE: report_info.VAL3,
                P_COMP_ID: company_info.PARTNER_ID,
                P_COMP_NM: company_info.TEXT,
                P_COMP_TAX: company_info.TAX_CODE,
                P_COMP_ADD: company_info.ADDR2,
                P_COMPANY: this.mstData.TCO_COMPANY_PK,
                P_SEQ: this.mstData.TAC_HGTRH_PK,
                P_BOOK_CCY: this.txtBookCCY,
                P_CIRCULARS: CIRCULARS_info,
                P_PK: this.mstData.PK
            }];
            console.log(param);
            var file_nm = report_info.VAL1 + "_" + this.user.USER_ID + ".xlsx";
            var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;
            try {
                const result = await this.$axios.$get(url_path, {
                    responseType: "blob",
                    params: {
                        para: param
                    }
                });
                if (result) {
                    this._ExcelSaveAs(result, file_nm);
                } else {
                    this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                }
            } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
            }
        },
        async On_Sum_AP() {
            this.mstData.TRANS_AMT = "";
            this.mstData.BOOKS_AMT = "";
            this.mstData.TRANS_AMT_VAT = "";
            this.mstData.BOOKS_AMT_VAT = "";
            this.total_rows_ap = "0 " + this.$t("row(s)");
            setTimeout(() => {
                var dxg_item = this.$refs.grdAP.getDataSource();
                var l_trans = 0;
                var l_books = 0;
                var l_trans_vat = 0;
                var l_books_vat = 0;
                this.mstData.TRANS_AMT = (l_trans);
                this.mstData.BOOKS_AMT = (l_books);
                this.mstData.TRANS_AMT_VAT = (l_trans_vat);
                this.mstData.BOOKS_AMT_VAT = (l_books_vat);

                dxg_item.forEach(item => {
                    l_trans = l_trans + Number(item.TRANS_AMT);
                    l_books = l_books + Number(item.BOOKS_AMT);
                    l_trans_vat = l_trans_vat + Number(item.TRANS_AMT_VAT); 
                    l_books_vat = l_books_vat + Number(item.BOOKS_AMT_VAT);
                });
                this.total_rows = dxg_item.length + " " + this.$t("row(s)");
                this.mstData.TRANS_AMT = (l_trans);
                this.mstData.BOOKS_AMT = (l_books);
                this.mstData.TRANS_AMT_VAT = (l_trans_vat);
                this.mstData.BOOKS_AMT_VAT = (l_books_vat);
            }, 500);
        },
        onSelectionChangedAP() {
            var l_trans = 0;
            var l_books = 0
            var l_trans_vat = 0;
            var l_books_vat = 0
            for (let i = 0; i < this.$refs.grdAP.getDataSource().length; i++) {
                l_trans     += this.$refs.grdAP.getDataSource()[i].TRANS_AMT;
                l_books     += this.$refs.grdAP.getDataSource()[i].BOOKS_AMT;
                l_trans_vat += this.$refs.grdAP.getDataSource()[i].TRANS_AMT_VAT;
                l_books_vat += this.$refs.grdAP.getDataSource()[i].BOOKS_AMT_VAT;

            }
            this.total_rows_ap = this.$refs.grdAP.getDataSource().length + " " + this.$t("row(s)");
            this.mstData.TRANS_AMT = (l_trans);
            this.mstData.BOOKS_AMT = (l_books);
            this.mstData.TRANS_AMT_VAT = (l_trans_vat);
            this.mstData.BOOKS_AMT_VAT = (l_books_vat);
            
        },
        onAfterLoadAP(){
            this.total_rows_ap = this.$refs.grdAP.getDataSource().length + " " + this.$t("row(s)");
        },
        On_Sum() {
            this.txt_total_trans = "";
            this.txt_total_books = "";
            this.total_rows = "0 " + this.$t("row(s)");
            setTimeout(() => {
                var dxg_item = this.$refs.grdItem.getDataSource();
                var l_trans = 0;
                var l_books = 0;
                this.txt_total_trans = (l_trans);
                this.txt_total_books = (l_books);
                dxg_item.forEach(item => {
                    l_trans = l_trans + Number(item.TRANS_AMT_ALLOCATE);
                    l_books = l_books + Number(item.BOOKS_AMT_ALLOCATE);
                });
                this.total_rows = dxg_item.length + " " + this.$t("row(s)");
                this.txt_total_trans = l_trans;
                this.txt_total_books = l_books;
            }, 500);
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
                this.selectedCompany = this.companyList[0].PK;
            } else {
                this.companyList = [];
                this.selectedCompany = "";
            }
        },
    },
};
</script>
