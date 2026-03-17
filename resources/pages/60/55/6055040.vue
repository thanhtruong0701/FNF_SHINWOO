<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-1" v-resize="onResize">
    <v-row no-gutters class="pt-1">
        <v-col cols="12">
            <v-card>
                <v-row dense align="center" justify="space-between" class="">
                    <v-col cols="3" class="pl-10">
                        <div class="d-flex">
                            <b>
                                <GwRadioGroup slot="8" row :items="radioGroups" v-model="rd_GroupTabs" />
                                <!-- <v-radio-group dense v-model="rd_GroupTabs" row hide-details hidden>
                                    <v-radio :label='$t("prepare")' value="0"></v-radio>
                                    <v-radio :label='$t("payable")' value="1"></v-radio>
                                    <v-radio :label='$t("paid")' value="2"></v-radio>
                                </v-radio-group> -->
                            </b>
                        </div>
                    </v-col>
                    <div class="d-flex justify-end">
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="onClick('SEARCH')" />
                        <BaseButton icon_type="update" :btn_text="$t('update')" :disabled="btnUpdate" @onclick="onClick('UPDATE')" />
                        <BaseButton icon_type="confirm" :btn_text="$t('payment')" :disabled="btnPayment" @onclick="onClick('PAYMENT')" />
                        <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="btnCancel" @onclick="onClick('CANCEL')" />
                        <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="btnPrint" @onclick="onClick('PRINT')" />
                    </div>
                </v-row>
                <v-row dense class="pl-2 pr-2">
                    <v-col cols="2">
                        <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('biz_place')" v-model="sel_BizPlace" :lstData="cbo_BizPlace" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="1">
                        <BaseSelect :label="$t('voucher_type')" v-model="sel_VoucherType" :lstData="cbo_VoucherType" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="1">
                        <BaseCheckbox :label="$t('auto_yn')" true-value="Y" false-value="N" v-model="chk_auto" />
                    </v-col>
                    <v-col cols="1">
                        <BaseInput v-model="txt_VoucherAuto" :label="$t('voucher_auto')" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput v-model="txt_VoucherNo" :label="$t('voucher_no')" />
                    </v-col>
                    <v-col cols="1">
                        <BaseInput :label="$t('seq')" v-model="txt_Seq" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker default v-model="dt_dttrs" />
                    </v-col>
                    <v-col cols="1">
                        <BaseSelect :label="$t('report')" v-model="sel_Report" :lstData="cbo_Report" item-text="NAME" item-value="CODE" />
                    </v-col>
                </v-row>
                <v-row dense class="pr-2 pl-2">
                    <v-col cols="1">
                        <BaseDatePicker start :label="$t('paydatr_to')" v-model="dt_PayFr" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker default :label="$t('paydatr_fr')" v-model="dt_PayTo" />
                    </v-col>
                    <v-col cols="1">
                        <BaseSelect :label="$t('type')" v-model="sel_Type" :lstData="cbo_Type" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('trans_group')" mandatory v-model="txt_TransNm" @dblClick="$refs.transTypeDialog.dialogIsShow = true">
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="$refs.transTypeDialog.dialogIsShow = true">mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="txt_TransNm='',txt_TransCd='',txt_TransPk=''">mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col>
                    <v-col cols="3">
                        <BaseInput :label="$t('customer')" v-model="txt_CusNm" @dblClick="$refs.partnerDialog.dialogIsShow = true">
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="$refs.partnerDialog.dialogIsShow = true">mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="txt_CusNm='',txt_CusCd='',txt_CusPk=''">mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('pl')" v-model="txt_PLNm" @dblClick="$refs.plUnitDialog.dialogIsShow = true">
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="$refs.plUnitDialog.dialogIsShow = true">mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="txt_PLNm='',txt_PLCd='',txt_PLPk=''">mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('creditaccount')" v-model="txt_AccNm" @dblClick="$refs.accountDialog.dialogIsShow = true" :disabled="true">
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="$refs.accountDialog.dialogIsShow = true" :disabled="true">mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="txt_AccNm='',txt_AccCd='',txt_AccPk=''" :disabled="true">mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col>
                </v-row>
                <v-row dense class=" pr-2 pl-2">
                    <v-col cols="2">
                        <BaseSelect :label="$t('bank')" v-model="sel_Bank" :lstData="cbo_Bank" item-text="BANK_ID" item-value="PK" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('dept')" v-model="sel_Dept" :lstData="cbo_Dept" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('received_person')" v-model="txt_RecPerson" />
                    </v-col>
                    <v-col cols="3">
                        <BaseInput :label="$t('description')" v-model="txt_Description" mandatory />
                    </v-col>
                    <v-col cols="3">
                        <BaseInput :label="$t('local_desc')" v-model="txt_LDescription" mandatory />
                    </v-col>

                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row no-gutters class="pt-1">
        <v-col cols="4" dense>
            <v-btn-toggle v-model="tabs" mandatory active-class="blue white--text" dense>
                <v-btn dense>
                    {{$t("prepare")}}
                </v-btn>
                <v-btn dense>
                    {{$t("payable")}}
                </v-btn>
                <v-btn dense>
                    {{$t("paid")}}
                </v-btn>
            </v-btn-toggle>
        </v-col>
        <v-spacer />

    </v-row>
    <v-row dense v-show="tabs == 0">
        <v-col cols="12" class="pa-1">
            <DataGridView ref="gridPrepare" :header="[  
                                    {  dataField: 'PK',                 caption: this.$t('seq') , allowEditing: false },
                                    {  dataField: 'VOUCHERNO',          caption: this.$t('voucherno') , allowEditing: false }, 
                                    {  dataField: 'CUSTID',             caption: this.$t('custid') , allowEditing: false },
                                    {  dataField: 'BUSPARTNER_LNM',     caption: this.$t('buspartner_lnm') , allowEditing: false  },
                                    {  dataField: 'PAY_FAMT',           caption: this.$t('pay_famt') , allowEditing: false , dataType: 'number', formatFloat : 2  },
                                    {  dataField: 'PAY_AMT',            caption: this.$t('pay_amt') , allowEditing: false, dataType: 'number'   },
                                    {  dataField: 'SERIAL_NO',          caption: this.$t('serial_no') , allowEditing: false },
                                    {  dataField: 'INVOICE_NO',         caption: this.$t('invoice_no') , allowEditing: false }, 
                                    {  dataField: 'INVOICE_DATE',       caption: this.$t('invoice_date') , allowEditing: true, dataType: 'date' },
                                    {  dataField: 'ACCD',               caption: this.$t('accd') , allowEditing: false},
                                    {  dataField: 'ACNM',               caption: this.$t('acnm') , allowEditing: true },

                                    {  dataField: 'PAY_DATE',           caption: this.$t('pay_date') , allowEditing: true, dataType: 'date' },
                                    {  dataField: 'PAY_CCY',            caption: this.$t('pay_ccy') , allowEditing: true },
                                    {  dataField: 'PAY_RATE',           caption: this.$t('pay_rate') , allowEditing: true, dataType: 'number'   },
                                    {  dataField: 'TR_REMARK',          caption: this.$t('tr_remark') , allowEditing: true },
                                    {  dataField: 'TR_REMARK2',         caption: this.$t('tr_remark2') , allowEditing: true },
                                    {  dataField: 'PAY_METHOD',         caption: this.$t('pay_method') , allowEditing: true }
                                 ]" :max_height="limitHeight" select_mode="Multiple" sel_procedure="AC_SEL_6055040_EXT_PAYMENT_NC" :filter_paras="[sel_Company, txt_Seq, dt_PayFr, dt_PayTo, txt_CusPk, txt_VoucherNo, txt_PLPk, sel_Type, tabs, sel_BizPlace]" />

        </v-col>
    </v-row>
    <v-row dense v-show="tabs == 1">
        <v-col cols="12" class="pa-1">
            <DataGridView ref="gridPayable" :header="[  

                                    {  dataField: 'VOUCHER_TYPE',       caption: this.$t('voucher_type') , allowEditing: false,},
                                    {  dataField: 'VOUCHERNO',          caption: this.$t('voucherno') , allowEditing: false },
                                    {  dataField: 'TR_DATE',            caption: this.$t('tr_date') , allowEditing: false  },
                                    {  dataField: 'TOT_AMT',            caption: this.$t('tot_amt') , allowEditing: false , dataType: 'number'  },
                                    {  dataField: 'REMARK',             caption: this.$t('remark') , allowEditing: false  },
                                    {  dataField: 'REMARK2',            caption: this.$t('remark2') , allowEditing: false }, 

                                 ]" :max_height="limitHeight/4-10" @cellClick="onCellClick" select_mode="Multiple" sel_procedure="AC_SEL_6055040_EXT_PAYMENT_NC" :filter_paras="[sel_Company, txt_Seq, dt_PayFr, dt_PayTo, txt_CusPk, txt_VoucherNo, txt_PLPk, sel_Type, tabs, sel_BizPlace]" />

        </v-col>
    </v-row>
    <!-- Table -->
    <v-row align="center" justify="center" dense v-show="tabs == 1">
        <v-col cols="12">
            <div class="d-flex">
                <v-row dense align="start" justify="space-between">
                    <v-col :cols="dtlGridCols">
                        <div class="d-flex flex-column">
                            <div class="d-flex flex-column">
                                <v-row dense class="pb-1">
                                    <v-col cols="12">
                                        <v-sheet class="d-flex justify-space-between" width="100%">
                                            <v-sheet width="12%" class="pl-1 pr-1">
                                                <BaseInput :label="$t('transaction_credit')" readonly v-model="txtSumTransDebit" acntoutline /> 
                                            </v-sheet>
                                            <v-sheet width="12%" class="pr-1">
                                                <BaseInput :label="$t('book_credit')" readonly v-model="txtSumBookDebit" acntoutline />
                                            </v-sheet>
                                            <v-sheet width="12%" class="pr-1">
                                                <BaseInput :label="$t('total_transaction_credit')" readonly v-model="txtTotalTransCredit" acntoutline />
                                            </v-sheet>
                                            <v-sheet width="12%" class="pr-1">
                                                <BaseInput :label="$t('total_book_credit')" readonly v-model="txtTotalBookCredit" acntoutline />
                                            </v-sheet>
                                            <v-spacer />
                                            <div class="d-flex justify-end mb-2">
                                                <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="isProcessing" @onclick="onClick('NEW_DEBIT')" />
                                                <BaseButton icon_type="update" :btn_text="$t('update')" :disabled="isProcessing" @onclick="onClick('UPDATE_DEBIT')" />
                                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClick('DELETE_DEBIT')" />
                                            </div>
                                        </v-sheet>
                                    </v-col>
                                </v-row>
                                <DataGridView ref="gridDebit" :header="[  
                                    {  dataField: 'TYPE_REF',       caption: this.$t('type_ref') , allowEditing: true }, 
                                        {  dataField: 'ACCD',       caption: this.$t('account_code') , allowEditing: true }, 
                                        {  dataField: 'ACNM',        caption: this.$t('account_name') , allowEditing: true },
                                        {  dataField: 'CCY',         caption: this.$t('ccy') , allowEditing: true,
                                                   lookup: { displayExpr: 'CODE', valueExpr: 'CODE', dataSource: this.cbo_Ccy}, 
                                                    setCellValue(newData, value, currentRowData) {RowEditDrCr(newData, value, currentRowData, 'DR','CCY')}  },
                                        {  dataField: 'TR_RATE',     caption: this.$t('rate') , allowEditing: true , dataType: 'number'  ,  
                                                    setCellValue(newData, value, currentRowData) {RowEditDrCr(newData, value, currentRowData, 'DR','TR_RATE')}},
                                        {  dataField: 'TR_AMT',      caption: this.$t('amt_trans') , allowEditing: true , dataType: 'number', formatFloat : 2,  
                                                    setCellValue(newData, value, currentRowData) {RowEditDrCr(newData, value, currentRowData, 'DR','TR_AMT')}   },
                                        {  dataField: 'BOOK_AMT',    caption: this.$t('amt_book') , allowEditing: true , dataType: 'number' },
                                        {  dataField: 'REMARK',      caption: this.$t('description') , allowEditing: true,  width: 150 }, 
                                        {  dataField: 'REMARK2',     caption: this.$t('local_description') , allowEditing: true, width: 150  }]" :max_height="limitHeightRight / 2+10" @setDataSource="afterSaveCrt" select_mode="Multiple" @cellDblClick="onCellGrdDebitClick" @cellClick="OnCellDRCR" @onSelectionChanged="onSelectionDebitChanged" sel_procedure="AC_SEL_6055040_DTL_PAYMENT" :filter_paras="[this.MST_PK, 'D']" upd_procedure="AC_UPD_6055040_DTL_PAYMENT" :update_paras="[
                                        'PK',  'TAC_ABACCTCODE_PK',  'TYPE_REF','CCY','TR_RATE','TR_AMT','BOOK_AMT','REMARK','REMARK2','TFN_EPPAYTRH_PK','DRCR_ORD','DRCR_TYPE','TFN_EPPAY_PK','TCO_COMPANY_PK','FGED_YN','BK_RATE','TFN_EPPAYTR_PK'
                                             ]" />
                            </div>
                            <div class="d-flex flex-column">
                                <v-row dense class="pb-1">
                                    <v-col cols="12">
                                        <v-sheet class="d-flex justify-space-between" width="100%">
                                            <v-sheet width="12%" class="pl-1 pr-1">
                                                <BaseInput :label="$t('transaction_credit')" readonly v-model="txtSumTransCredit" acntoutline />
                                            </v-sheet>
                                            <v-sheet width="12%" class="pr-1">
                                                <BaseInput :label="$t('book_credit')" readonly v-model="txtSumBookCredit" acntoutline />
                                            </v-sheet>
                                            <v-sheet width="12%" class="pr-1">
                                                <BaseInput :label="$t('total_transaction_credit')" readonly v-model="txtTotalTransCredit" acntoutline />
                                            </v-sheet>
                                            <v-sheet width="12%" class="pr-1">
                                                <BaseInput :label="$t('total_book_credit')" readonly v-model="txtTotalBookCredit" acntoutline />
                                            </v-sheet>
                                            <v-spacer />
                                            <div class="d-flex justify-end">
                                                <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="isProcessing" @onclick="onClick('NEW_CREDIT')" />
                                                <BaseButton icon_type="update" :btn_text="$t('update')" :disabled="isProcessing" @onclick="onClick('UPDATE_CREDIT')" />
                                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClick('DELETE_CREDIT')" />
                                            </div>
                                        </v-sheet>
                                    </v-col>
                                </v-row>
                                <DataGridView ref="gridCredit" :header="[     
                                    {  dataField: 'TYPE_REF',       caption: this.$t('type_ref') , allowEditing: true }, 
                                            {  dataField: 'ACCD',       caption: this.$t('account_code') , allowEditing: true }, 
                                            {  dataField: 'ACNM',        caption: this.$t('account_name') , allowEditing: true },
                                            {  dataField: 'CCY',         caption: this.$t('ccy') , allowEditing: true,
                                                   lookup: { displayExpr: 'CODE', valueExpr: 'CODE', dataSource: this.cbo_Ccy}, 
                                                    setCellValue(newData, value, currentRowData) {RowEditDrCr(newData, value, currentRowData, 'CR','CCY')}  },
                                            {  dataField: 'TR_RATE',     caption: this.$t('rate') , allowEditing: true , dataType: 'number'  ,  
                                                    setCellValue(newData, value, currentRowData) {RowEditDrCr(newData, value, currentRowData, 'CR','TR_RATE')}},
                                            {  dataField: 'TR_AMT',      caption: this.$t('amt_trans') , allowEditing: true , dataType: 'number', formatFloat : 2,  
                                                    setCellValue(newData, value, currentRowData) {RowEditDrCr(newData, value, currentRowData, 'CR','TR_AMT')}   },
                                            {  dataField: 'BOOK_AMT',    caption: this.$t('amt_book') , allowEditing: true , dataType: 'number' },
                                            {  dataField: 'REMARK',      caption: this.$t('description') , allowEditing: true, width: 150 }, 
                                            {  dataField: 'REMARK2',     caption: this.$t('local_description') , allowEditing: true, width: 150 },
                                            ]" :max_height="limitHeightRight / 2+10" @setDataSource="afterSaveCrt" select_mode="Multiple" sel_procedure="AC_SEL_6055040_DTL_PAYMENT" :filter_paras="[this.MST_PK, 'C']" @cellDblClick="onCellGrdCreditClick" @cellClick="OnCellDRCR" @onSelectionChanged="onSelectionCreditChanged" upd_procedure="AC_UPD_6055040_DTL_PAYMENT" :update_paras="[
                                            'PK','TAC_ABACCTCODE_PK','TYPE_REF','CCY','TR_RATE','TR_AMT','BOOK_AMT','REMARK','REMARK2','TFN_EPPAYTRH_PK','DRCR_ORD','DRCR_TYPE','TFN_EPPAY_PK','TCO_COMPANY_PK','FGED_YN','BK_RATE','TFN_EPPAYTR_PK'
                                                                    ]" />
                            </div>
                        </div>
                    </v-col>
                    <v-col v-show="showCtl" :cols="ctlCols">
                        <div class="d-flex flex-column">
                            <div class="d-flex align-center justify-space-between">
                                <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="toggleCtl">
                                    <v-icon v-if="showCtl">{{ showCtl ? 'mdi-skip-previous' : 'mdi-skip-next'}}</v-icon>
                                </v-btn>
                                <v-spacer></v-spacer>
                                <div class="d-flex justify-end mb-2">
                                    <BaseButton icon_type="confirm" :btn_text="$t('treament')" :disabled="btnsTreament" @onclick="onClick('TREAMENT')" />
                                </div>
                            </div>
                            <DataGridView ref="grdControl" :header="[  
                                    {  dataField: 'ITEM_ALIAS',  caption: this.$t('item_alias')   }, 
                                    {  dataField: 'ITEM_CODE',   caption: this.$t('item_code')   },
                                    {  dataField: 'ITEM_NAME',   caption: this.$t('item_name')    },
                                    ]" :max_height="limitHeightRight + 60" select_mode="Single" sel_procedure="AC_SEL_6055040_ITEM_PAYMENT" :filter_paras="[sel_Company, this.DRCR_PK, this.ACC_DRCR_PK, this.DRCR_TYPE, this.MST_PK]" @setDataSource="afterLoad" @cellDblClick="cellControlDblClick" upd_procedure="AC_UPD_6055040_ITEM_PAYMENT" :update_paras="['PK', 'TFN_EPPAYTRD_PK', 'TAC_ABACCTITEM_PK', 'ITEM_CODE', 'ITEM_NAME', 'TABLE_NM','TABLE_PK']" />
                        </div>
                    </v-col>
                </v-row>
            </div>
        </v-col>
    </v-row>
    <v-row dense v-show="tabs == 2">
        <v-col cols="12" class="pa-1">
            <DataGridView ref="gridPaid" :header="[  
                                    {  dataField: 'TAC_HGTRH_PK',                 caption: this.$t('seq') , allowEditing: false },
                                    {  dataField: 'VOUCHER_TYPE',       caption: this.$t('voucher_type') , allowEditing: false }, 
                                    {  dataField: 'VOUCHERNO',          caption: this.$t('voucherno') , allowEditing: false },
                                    {  dataField: 'TR_DATE',            caption: this.$t('tr_date') , allowEditing: false  },
                                    {  dataField: 'TOT_AMT',            caption: this.$t('tot_amt') , allowEditing: false , dataType: 'number'  },
                                    {  dataField: 'REMARK',             caption: this.$t('remark') , allowEditing: false  },
                                    {  dataField: 'REMARK2',            caption: this.$t('remark2') , allowEditing: false },  

                                 ]" :max_height="limitHeight"  @cellDblClick="selectInquiryRow" select_mode="Multiple" sel_procedure="AC_SEL_6055040_EXT_PAYMENT_NC" :filter_paras="[sel_Company, txt_Seq, dt_PayFr, dt_PayTo, txt_CusPk, txt_VoucherNo, txt_PLPk, sel_Type, tabs, sel_BizPlace]" />

        </v-col>
    </v-row>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <transaction-type-dialog ref="transTypeDialog" @returnTransactionTypeInfo="mappingTransType"></transaction-type-dialog>
    <confirm-dialog ref="confirmDialog2" @onConfirm="OnConfirm" />
    <confirm-dialog ref="confirmDialog" @onConfirm="OnUpdatePayCancel" />
    <pl-unit-dialog ref="plUnitDialog" @returnPlUnitInfo="handleReturnedPlUnit" />
    <cost-center-dialog ref="refPLCenter" :companyPK="user.TCO_COMPANY_PK" @returnData="callBackPLCenter"></cost-center-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" :companyPK="sel_Company" :AcntType="true" />
    <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccCode" />
    <account-dialog ref="accountDialog2" :multiSelectMode="multiSelectMode" @returnAccountInfo="mappingAccount" />
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
    <dynamic-dialog ref="refDynamicDialog" :companyPK="sel_Company" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :from_date="dynamicFromDate" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="callBackDynamicDialog"></dynamic-dialog>
    <ctrl-apply-invoice-dialog ref="ctrlapplyinvoice" @returnApplyInvoiceInfo="returnApplyInvoiceInfo" :company="sel_Company" :accountItem="accountItem" :partnerItem="PartnerItem" :date="tab2_TR_DATE" :ccy="getCcy"></ctrl-apply-invoice-dialog>
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import PlUnitDialog from "@/components/dialog/PlUnitDialog";
import PartnerDialog from "@/components/dialog/PartnerDialog";
import AccountDialog from '@/components/dialog/AccountDialog';
import CtrlApplyInvoiceDialog from "@/components/dialog/CtrlApplyInvoiceDialog";
import DynamicDialog from "@/components/dialog/DynamicDialog";
import transactionTypeDialog from "@/components/dialog/TransactionTypeDialog";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        ConfirmDialog,
        AlertDialog,
        PlUnitDialog,
        PartnerDialog,
        AccountDialog,
        CtrlApplyInvoiceDialog,
        DynamicDialog,
        transactionTypeDialog,
        CostCenterDialog: () => import("@/components/dialog/CostCenterDialog"),
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
    },
    /*############### data ##########################*/
    data: () =>
        ({
            rd_GroupTabs: "0",
            btnSearch: false,
            btnPrint: true,
            btnPayment: true,
            btnCancel: true,
            btnUpdate: false,
            btnsTreament: false,

            cbo_Company: [],
            sel_Company: 0,
            cbo_VoucherType: [],
            sel_VoucherType: "",
            txt_VoucherAuto: "",
            txt_VoucherNo: "",
            txt_Seq: "",
            dt_dttrs: "",

            dt_PayTo: "",
            dt_PayFr: "",
            cbo_Type: [],
            sel_Type: "",
            txt_TransNm: "",
            txt_TransCd: "",
            txt_TransPk: "",
            txt_CusNm: "",
            txt_CusCd: "",
            txt_CusPk: "",
            txt_PLNm: "",
            txt_PLCd: "",
            txt_PLPk: "",
            cbo_Report: [],
            sel_Report: "",

            cbo_Bank: [],
            sel_Bank: "",
            cbo_Dept: [],
            sel_Dept: "",
            txt_Description: "",
            txt_LDescription: "",

            txt_AccNm: "",
            txt_AccCd: "",
            txt_AccPk: "",
            tabs: 0,
            txt_RecPerson: "",

            txt_BookCcy: "",
            chk_auto: "N",
            txt_BookRate: "",
            txt_Action: "",
            MST_PK: "",
            TFN_EPPAYTR_PK: "",
            TCO_BUSPARTNER_PK: "",
            PARTNER_NAME: "",
            PARTNER_ID : "",
            showCtl: false,
            ctlCols: 0,
            selectedGrid: "",
            multiSelectMode: false,
            txtBookExRate: "",
            txtBookCCY: "",
            itemClickRow: "",
            DRCR_PK: "",
            ACC_DRCR_PK: "",
            DRCR_TYPE: "",
            _getAutoYn: "N",
            cbo_BizPlace: [],
            sel_BizPlace: "",
            ctlList: [],
            partnerDialogType: "",

            tab2_TR_DATE: "",
            transTypeList: [],
            accountItem: {},
            PartnerItem: {},
            getCcy: "",
            moreParas: null,
            autoSearch: false,
            dynamicHeader: [],
            codeLabel: "",
            nameLabel: "",
            dialogTitle: "",
            procedure: "",
            dynamicFromDate: "",
            selRowMstT2: {},
            selectedRowDetail: {},
            selectedRow: {},
            cbo_Ccy: [],
            
            seqArray: [],
            currentSeq: null,

            txtSumTransDebit: 0,
            txtSumTransCredit: 0,
            txtSumBookDebit: 0,
            txtSumBookCredit: 0,
            txtTotalTransDebit: "0",
            txtTotalTransCredit: "0",
            txtTotalBookDebit: "0",
            txtTotalBookCredit: "0",
            
            selectedDebitDatas: [],
            selectedCreditDatas: [],

        }),
    /*############### created #######################*/
    async created() {
        this.getCompanyList();
    },
    /*############### watch ######################*/
    watch: {
        sel_BizPlace(val) {

            this.getCommonCode("BANK");
        },
        rd_GroupTabs(val) {
            this.tabs = Number(val)
        },
        sel_Company(val) {
            if (val) {
                this.getCommonCode("TYPE");
                this.getCommonCode("TRANS");
                this.getCommonCode("DEPT");
                this.getCommonCode("VOUCHER");
                this.getCommonCode("VOUCHER_AUTO");
                this.getCommonCode("REPORT");
                this.getCommonCode("BOOK_CCY");
                this.getCommonCode("CCY");
                this.getCommonCode("BIZ_PLACE");
                this.getCommonCode("BANK");
            }
        },
        tabs(val) {
            this.onClick("SEARCH");
            this.rd_GroupTabs = `${val}`;
            if (this.tabs == 0) {
                this.btnPayment = true;
                this.btnCancel = true;
                this.btnUpdate = false;
                this.btnPrint = true;
            } else if (this.tabs == 1) {
                this.btnPayment = false;
                this.btnCancel = false;
                this.btnUpdate = true;
                this.btnPrint = true;
            } else if (this.tabs == 2) {
                this.btnPayment = true;
                this.btnCancel = false;
                this.btnUpdate = true;
                this.btnPrint = false;
            }
        }
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return this.windowHeight - 320
        },
        limitHeightRight() {
            return this.limitHeight * 0.6 + 20;
        },
        txt_date() {
            return this._formatDateToSave(new Date());
        },
        dtlGridCols() {
            return 12 - this.ctlCols;
        },
        radioGroups() {
            return [{
                    value: "0",
                    text: this.$t('prepare')
                },
                {
                    value: "1",
                    text: this.$t('payable')
                },
                {
                    value: "2",
                    text: this.$t('paid')
                }
            ]
        },
        // smallCol() {
        //     return 4
        // },
        // bigCol() {
        //     if (this.showCtl) {
        //         return 12 - this.smallCol
        //     }
        //     return 12
        // }
    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
    },
    /*############### methods #######################*/
    methods: {
        async getCompanyList() {
            const result = await this._getCompanyByUser(this.user.PK);
            if (result) {
                this.cbo_Company = result;
                this.cbo_Company_p = result;
                this.sel_Company = this.cbo_Company[0].PK;
            }
        },
        async getCommonCode(obj) {
            var Param = [],
                dso;
            switch (obj) {
                case "TYPE":
                    this.Param = 'EACAB001';
                    const result_Type = await this._getCommonCode("EACAB001", "");
                        this.cbo_Type = result_Type;
                        this.sel_Type = 'AL';
                    break;
                case "TRANS":
                    this.Param = 'Y001';
                    dso = {
                        type: "list",
                        selpro: "AC_SEL_TRANACTION_TYPE_", //AC_SEL_6015050_ABTRTYPE
                        para: [this.sel_Company, 'Y', this.Param, ""]
                    };
                    break;
                case "DEPT":
                    this.Param = '';
                    break;
                case "BANK":
                    this.Param = '';
                    dso = {
                        type: "list",
                        selpro: "AC_SEL_BANK_LIST_V3",
                        para: [this.sel_Company, this.sel_BizPlace]
                    };
                    break;
                case "VOUCHER":
                    this.Param = 'ACBG0130';
                    break;
                case "REPORT":
                    this.Param = 'GFQC0016';
                    const result_Report = await this._getCommonCode("GFQC0016", "");
                        this.cbo_Report = result_Report;
                    break;
                case "BOOK_CCY":
                    this.Param = "ACBG0040";
                    break;
                case "VOUCHER_AUTO":
                    this.Param = "EACAB004";
                    break;
                case "BIZ_PLACE":
                    dso = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE_V2',
                        para: [this.sel_Company, this.user.PK]
                    };
                    break;
                case "CCY":
                    this.Param = 'ACAB0110';
                    break;
            }
            // const result =  await this._getCommonCode(this.Param, this.sel_Company);  
            const result = obj == 'DEPT' ? await this._getOrg(this.sel_Company) : (obj == 'TRANS' || obj == 'BANK' || obj == 'BIZ_PLACE') ? await this._dsoCall(dso, "select", false) : await this._getCommonCode(this.Param, this.sel_Company);
            if (result.length > 0) {
                switch (obj) {
                    // case "TYPE":
                    //     this.cbo_Type = result;
                    //     this.sel_Type = 'AL';
                    //     break;
                    case "TRANS":
                        this.txt_TransPk = result[0].PK;
                        this.txt_TransCd = result[0].TR_TYPE;
                        this.txt_TransNm = result[0].TR_TYPE + " - " + result[0].TR_TPNM; //TR_NM
                        this.txt_Description = result[0].DESCRIPT;
                        this.txt_LDescription = result[0].DESCRIPTLOCAL;
                        break;
                    case "DEPT":
                        this.cbo_Dept = result;
                        this.sel_Dept = this.user.TCO_ORG_PK;
                        break;
                    case "BANK":
                        this.cbo_Bank = result;
                        break;
                    case "VOUCHER":
                        var _copy = [...result];
                        _copy = _copy.filter(x => x.VAL3 == "BN");
                        this.cbo_VoucherType = _copy.sort(function (a, b) {
                            return a.ORD - b.ORD;
                        });
                        // this.sel_VoucherType = 'BP';
                        break;
                    case "REPORT":
                        //this.cbo_Report = result;
                        // this.sel_Report = '40';
                        break;
                    case "BOOK_CCY":
                        for (var i = 0; i < result.length; i++) {
                            if (result[i].DEF_YN == 'Y') {
                                this.txt_BookCcy = result[i].CODE;
                            }
                        }
                        this.txt_BookRate = await this.OnGetRate(this.txt_BookCcy, this.txt_date);
                        break;
                    case "VOUCHER_AUTO":
                        var get_auto = "";
                        for (var i = 0; i < result.length; i++) {
                            if (result[i].DEF_YN == 'Y') {
                                get_auto = result[i].CODE;
                                this.chk_auto = result[i].CODE;
                                this._getAutoYn = result[i].CODE;
                            }
                        }
                        if (get_auto == "") {
                            this.chk_auto = "N";
                            this._getAutoYn = "N";
                        }
                        break;
                    case "BIZ_PLACE":
                        this.cbo_BizPlace = result;
                        break;
                    case "CCY":
                        this.cbo_Ccy = result;
                        break;

                }
            }
        },
        toggleCtl() {
            if (this.showCtl == true) {
                this.showCtl = false;
                this.ctlCols = 0;
            } else {
                this.showCtl = true;
                this.ctlCols = 3;
            }
        },
        OnCellDRCR(item) {
            this.selectedRowDetail = {
                ...item
            }
            this.DRCR_PK = item.data.PK;
            this.ACC_DRCR_PK = item.data.TAC_ABACCTCODE_PK;
            this.DRCR_TYPE = item.data.DRCR_TYPE;
            //this.MST_PK 
            this.$refs.grdControl.loadData();
        },
        afterLoad() {
            this.ctlList = this.$refs.grdControl.getDataSource();
            // console.log('afterLoad',this.selectedRowDetail);
            if (this.ctlList.length > 0) {
                this.showCtl = true;
                this.ctlCols = 3;
                this.ctlList.forEach(e => {
                    if (!e.ITEM_CODE) //&& this.mstData.TCO_BUSPARTNER_PK > 0)
                        if (e.ITEM_ALIAS == "CUSTOMER") {
                            e.ITEM_CODE = ''; //this.mstData.PARTNER_ID;
                            e.ITEM_NAME = ''; //this.mstData.PARTNER_NAME;
                            e.TABLE_NM = "TCO_BUSPARTNER";
                            e.TABLE_PK = ''; //this.mstData.TCO_BUSPARTNER_PK;
                            e._rowstatus = "u";
                        } else if (e.ITEM_ALIAS == "CUSTOMER NAME") {
                        e.ITEM_CODE = ''; //this.mstData.PARTNER_NAME;
                        e._rowstatus = "u";
                    } else if (e.ITEM_ALIAS == "BIZ PLACE") {
                        let loc_id = "",
                            loc_nm = "";
                        this.cbo_BizPlace.forEach(k => {
                            if (k.PK === this.sel_BizPlace) {
                                loc_id = k.NAME;
                                loc_nm = k.TEXT;
                            }
                        });
                        e.ITEM_CODE = loc_id;
                        e.ITEM_NAME = loc_nm;
                        e.TABLE_NM = "TCO_BUSPLACE";
                        e.TABLE_PK = this.sel_BizPlace;
                        e._rowstatus = "u";
                    }
                });
                this.ctlList_formatNumber("F");
            } else {
                this.ctlList = [];
                this.showCtl = false;
                this.ctlCols = 0;
            }

        },
        ctlList_formatNumber(obj) {
            this.ctlList.forEach(e => {
                if (e.DATA_TYPE == "N" && e.ITEM_CODE != null) { //console.log( this._formatNumber(e.ITEM_CODE.replaceAll(",","")))
                    if (obj == "F") {
                        e.ITEM_CODE = this._formatNumber(e.ITEM_CODE.replaceAll(",", ""));
                    } else if (obj == "C") {
                        e.ITEM_CODE = e.ITEM_CODE.replaceAll(",", "");
                    }
                }
            });

        },
        onCellGrdDebitClick(row) {
            this.itemClickRow = row;
            this.selectedRowDetail = {
                ...row
            };
            if (row.column.dataField === "ACCD" || row.column.dataField === "ACNM") {
                this.multiSelectMode = false;
                this.selectedGrid = "D";
                this.selectedRow = row;
                this.openAccountDialog();
            }
        },
        onCellGrdCreditClick(row) {
            this.itemClickRow = row;
            this.selectedRowDetail = {
                ...row
            };
            if (row.column.dataField === "ACCD" || row.column.dataField === "ACNM") {
                this.multiSelectMode = false;
                this.selectedGrid = "C";
                this.selectedRow = row;
                this.openAccountDialog();
            }
        },
        onCellClick(item) {
            this.selRowMstT2 = {
                ...item
            };
            // console.log('vng-154-dvg^_^: > file: 6055040.vue > line 730 > onCellClick > selRowMstT2', this.selRowMstT2);
            this.MST_PK = item.data.TFN_EPPAYTRH_PK;
            this.TFN_EPPAYTR_PK = item.data.TFN_EPPAYTR_PK;
            this.TCO_BUSPARTNER_PK   = item.data.TCO_BUSPARTNER_PK;
            this.PARTNER_ID          = item.data.PARTNER_ID;
            this.PARTNER_NAME        = item.data.PARTNER_NAME;
            this.$refs.gridDebit.loadData();
            this.$refs.gridCredit.loadData();

        },
        selectInquiryRow({ rowType, data }) {
            if(rowType === "data") {
                this.currentSeq = data.TAC_HGTRH_PK
                this.seqArray = this.$refs.gridPaid.getDataSource().map(x => x.PK) 
                this.$refs.accountSlipDialog.dialogIsShow = true
            }
        },
        onClick(obj) {
            this.txt_Action = obj;
            switch (obj) {
                case "SEARCH":
                    if (this.tabs == 0) {
                        this.$refs.gridPrepare.loadData();
                        setTimeout(() => {

                        }, 100);
                    }
                    if (this.tabs == 1) {
                        this.$refs.gridPayable.loadData();
                        setTimeout(() => {

                        }, 100);
                    }
                    if (this.tabs == 2) {
                        this.$refs.gridPaid.loadData();
                        setTimeout(() => {

                        }, 100);
                    }
                    break;
                case 'PAYMENT':
                    this.$refs.confirmDialog.showConfirm('Are_you_sure_you_want_to_payment?');
                    break;
                case "CANCEL":
                    this.$refs.confirmDialog.showConfirm('Are_you_sure_you_want_to_cancel?');
                    break;
                case "UPDATE":
                    if (this.onCheck()) {
                        this.$refs.confirmDialog.showConfirm('Are_you_sure_you_want_to_update_payment?');
                    }
                    break;
                case "NEW_DEBIT":
                    this.multiSelectMode = true;
                    this.selectedGrid = "D";
                    this.openAccountDialog();
                    break;
                case "UPDATE_DEBIT":
                    this.OnConfirm();
                    //this.$refs.confirmDialog2.showConfirm(this.$t("are_you_sure_you_want_to_save"));
                    break;
                case "DELETE_DEBIT":
                    this.$refs.confirmDialog2.showConfirm(this.$t("are_you_sure_you_want_to_delete"), "warning");
                    break;
                case "NEW_CREDIT":
                    this.multiSelectMode = true;
                    this.selectedGrid = "C";
                    this.openAccountDialog();
                    break;
                case "UPDATE_CREDIT":
                    this.OnConfirm();
                    //this.$refs.confirmDialog2.showConfirm(this.$t("are_you_sure_you_want_to_save"));
                    break;
                case "DELETE_CREDIT":
                    this.$refs.confirmDialog2.showConfirm(this.$t("are_you_sure_you_want_to_delete"), "warning");
                    break;
                case "TREAMENT":
                    this.OnConfirm();
                    //this.$refs.confirmDialog2.showConfirm(this.$t("are_you_sure_you_want_to_save"), "warning");
                    break
                case "PRINT":
                    this.OnPrint();
                    break;

            }
        },
        validateControl() {
            for (let i = 0; i < this.ctlList.length; i++)
                if (
                    this.ctlList[i].MANDATORY_YN == "Y" &&
                    !this.ctlList[i].ITEM_CODE &&
                    this.selectedRowDetail.data._rowstatus != "d"
                ) {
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
        openAccountDialog() {
            this.$refs.accountDialog2.dialogIsShow = true;
        },
        mappingAccount(item) {
            if (!this.multiSelectMode) {
                if (this.selectedGrid == "D") {
                    // console.log(row);
                    this.$refs.gridDebit.setCellValue("ACCD", item.AC_CD, this.itemClickRow.data.PK);
                    this.$refs.gridDebit.setCellValue("ACNM", item.AC_NM, this.itemClickRow.data.PK);
                } else {
                    this.$refs.gridCredit.setCellValue("ACCD", item.AC_CD, this.itemClickRow.data.PK);
                    this.$refs.gridCredit.setCellValue("ACNM", item.AC_NM, this.itemClickRow.data.PK);
                }
            } else {
                if (this.selectedGrid == "D") {
                    // console.log(item);
                    let ord = 0,
                        ref = 0;
                    var debitList = this.$refs.gridDebit.getDataSource();
                    if (debitList.length > 0) {
                        ord = debitList[debitList.length - 1].DRCR_ORD;
                        ref = debitList[debitList.length - 1].TYPE_REF;
                    }
                    // if (this.$refs.gridDebit.getDataSource().length > 0) {
                    //     ord = this.$refs.gridDebit.getDataSource()[0].DRCR_ORD;
                    // }
                    item.forEach((e) => {
                        ord++;
                        this.$refs.gridDebit.addRowStruct({
                            TAC_ABACCTCODE_PK: e.PK,
                            TYPE_REF: 1,
                            ACCD: e.AC_CD,
                            ACNM: e.AC_NM,
                            CCY: e.CCY,
                            TR_RATE: 1,
                            TR_AMT: 0,
                            BOOK_AMT: 0,
                            DESCRIPTION: '',
                            DESCRIPTION_LOCAL: '',
                            TFN_EPPAYTRH_PK: this.MST_PK,
                            DRCR_ORD: ord,
                            DRCR_TYPE: "D",
                            TFN_EPPAY_PK: this.TFN_EPPAYTR_PK,
                            TCO_COMPANY_PK: this.sel_Company,
                            FGED_YN: '',
                            BK_RATE: this.txt_BookRate,
                            TFN_EPPAYTR_PK: '',
                            REMARK: (this.selRowMstT2.data ? this.selRowMstT2.data.REMARK : ''),
                            REMARK2: (this.selRowMstT2.data ? this.selRowMstT2.data.REMARK2 : '')
                        });
                    });
                    this.$refs.gridDebit.getDataGridViewControl().refresh();
                } else {
                    // console.log(item);
                    let ord = 0,
                        ref = 0;
                    var creditList = this.$refs.gridCredit.getDataSource();
                    if (creditList.length > 0) {
                        ord = creditList[creditList.length - 1].DRCR_ORD;
                        ref = creditList[creditList.length - 1].TYPE_REF;
                    }

                    // let ord = 0;
                    // if (this.$refs.gridCredit.getDataSource().length > 0) {
                    //     ord = this.$refs.gridCredit.getDataSource()[0].DRCR_ORD;
                    // }
                    item.forEach((e) => {
                        ord++;
                        this.$refs.gridCredit.addRowStruct({
                            TAC_ABACCTCODE_PK: e.PK,
                            TYPE_REF: 1,
                            ACCD: e.AC_CD,
                            ACNM: e.AC_NM,
                            CCY: e.CCY,
                            TR_RATE: 1,
                            TR_AMT: 0,
                            BOOK_AMT: 0,
                            DESCRIPTION: '',
                            DESCRIPTION_LOCAL: '',
                            TFN_EPPAYTRH_PK: this.MST_PK,
                            DRCR_ORD: ord,
                            DRCR_TYPE: "C",
                            TFN_EPPAY_PK: this.TFN_EPPAYTR_PK,
                            TCO_COMPANY_PK: this.sel_Company,
                            FGED_YN: '',
                            BK_RATE: this.txt_BookRate,
                            TFN_EPPAYTR_PK: '',
                            REMARK: (this.selRowMstT2.data ? this.selRowMstT2.data.REMARK : ''),
                            REMARK2: (this.selRowMstT2.data ? this.selRowMstT2.data.REMARK2 : '')
                        });
                    });
                    this.$refs.gridCredit.getDataGridViewControl().refresh();
                }
            }
        },
        handleReturnedPlUnit(data) {
            this.txt_PLPk = data.PK
            this.txt_PLNm = `${data.PL_CD} - ${data.PL_NM}`;
            this.txt_PLCd = `${data.PL_CD}`;
        },
        handleReturnedPartner(data) {

            if (this.partnerDialogType == "control") {
                if (this.selectedRow.data.TAC_ABACCTITEM_PK == "-1") {
                    const idx = this.ctlList.findIndex(
                        x => x.PK === this.selectedRow.data.PK
                    );

                    if (idx > -1) {
                        this.ctlList[idx].ITEM_CODE = data.PARTNER_ID;
                        this.ctlList[idx].ITEM_NAME = data.PARTNER_NAME;
                        this.ctlList[idx].TABLE_NM = "TCO_BUSPARTNER";
                        this.ctlList[idx].TABLE_PK = data.PK;
                        if (this.ctlList[idx]._rowstatus !== "i") {
                            this.ctlList[idx]._rowstatus = "u";
                        }
                    }
                }
            } else {
                this.txt_CusPk = `${data.PK}`;
                this.txt_CusNm = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`;
                this.txt_CusCd = `${data.PARTNER_ID}`;
            }
        },
        handleReturnedAccCode(data) {
            this.txt_AccPk = data.PK;
            this.txt_AccNm = `${data.AC_CD} - ${data.AC_NM}`;
            this.txt_AccCd = `${data.AC_CD}`;
        },
        async OnConfirm() {
            switch (this.txt_Action) {
                case "UPDATE_DEBIT":
                    this.$refs.gridDebit.saveData();
                    break;
                case "DELETE_DEBIT":
                    this.$refs.gridDebit.deleteRows();
                    this.$refs.gridDebit.saveData();
                    this.showCtl = false;
                    break;
                case "UPDATE_CREDIT":
                    this.$refs.gridCredit.saveData();
                    break;
                case "DELETE_CREDIT":
                    this.$refs.gridCredit.deleteRows();
                    this.$refs.gridCredit.saveData();
                    this.showCtl = false;
                    break;
                case "TREAMENT":
                    this.onSaveCtl();
                    break;
            }
        },
        async onSaveCtl() {

            if (!this.validateControl()) {
                return;
            }
            const pk = "" + this.selectedRowDetail.data.PK;
            if (this.selectedRowDetail.data.DRCR_TYPE == "C") {
                this.$refs.gridCredit.saveData();

            }
            if (this.selectedRowDetail.data.DRCR_TYPE == "D") {
                this.$refs.gridDebit.saveData();
            }
        },
        onSelectionDebitChanged({ selectedRowsData }) {
            let totalSumTransDebit = 0,
                totalSumBookDebit = 0;
            
            this.selectedDebitDatas = selectedRowsData;
            this.selectedDebitDatas.forEach(e => {
                totalSumTransDebit += parseFloat(e.TR_AMT);
                totalSumBookDebit += parseFloat(e.BOOK_AMT);
            });

            this.txtSumBookDebit = this._formatNumber(
                totalSumBookDebit,
                this.precision
            );
            this.txtSumTransDebit = this._formatNumber(totalSumTransDebit, 2);
        },
        onSelectionCreditChanged({ selectedRowsData }) {
            let totalSumTransCredit = 0,
                totalSumBookCredit = 0;

            this.selectedCreditDatas = selectedRowsData;
            this.selectedCreditDatas.forEach(e => {
                totalSumTransCredit += parseFloat(e.TR_AMT);
                totalSumBookCredit += parseFloat(e.BOOK_AMT);
            });

            this.txtSumBookCredit = this._formatNumber(
                totalSumBookCredit,
                this.precision
            );
            this.txtSumTransCredit = this._formatNumber(totalSumTransCredit, 2);
        },
        afterSaveCrt() {
            if (this.txt_Action == 'UPDATE_CREDIT' || this.txt_Action == 'UPDATE_DEBIT' || this.txt_Action == 'TREAMENT') {

                console.log('getDataSource',this.$refs.gridDebit.getDataSource());
                this.saveDsoCtl();
            }
            self = this;
            let totalTransDebit = 0,
                totalBookDebit = 0,
                totalTransCredit = 0,
                totalBookCredit = 0;

            this.debitList = this.$refs.gridDebit.getDataSource();
            self.debitList.forEach(e => {
                totalTransDebit += parseFloat(e.TR_AMT);
                totalBookDebit += parseFloat(e.BOOK_AMT);
            });
            self.txtTotalBookDebit = self._formatNumber(
                totalBookDebit,
                self.precision
            ); 
            self.txtTotalTransDebit = self._formatNumber(totalTransDebit, 2);
            this.creditList = this.$refs.gridCredit.getDataSource();
            self.creditList.forEach(e => {
                totalTransCredit += parseFloat(e.TR_AMT);
                totalBookCredit += parseFloat(e.BOOK_AMT);
            });
            self.txtTotalBookCredit = self._formatNumber(
                totalBookCredit,
                self.precision
            );
            self.txtTotalTransCredit = self._formatNumber(totalTransCredit, 2);
        },
        async saveDsoCtl() {
            if (this.ctlList.length == 0) {
                return;
            }
            if (!this.validateControl()) {
                return;
            }
            // if (this.selectedRowDetail.data.DRCR_TYPE == "D") {
            //     var debitList = this.$refs.gridDebit.getDataSource()
            //     console.log('debitList',debitList);
            //     debitList.forEach(e => {
            //         //console.log(e.TAC_ABACCTCODE_PK);
            //         //console.log(this.selectedRowDetail.data.TAC_ABACCTCODE_PK);  
            //         if (e.TAC_ABACCTCODE_PK == this.selectedRowDetail.data.TAC_ABACCTCODE_PK ) {
                        
            //             console.log('TAC_ABACCTCODE_PK : ',e.TAC_ABACCTCODE_PK);
            //             console.log('TAC_ABACCTCODE_PK - 2 : ',this.selectedRowDetail.data.TAC_ABACCTCODE_PK);
            //             this.DRCR_PK = e.PK;
            //             console.log('this.DRCR_PK - 2 : ' + this.DRCR_PK);
            //         }
            //     });

            // } else if (this.selectedRowDetail.data.DRCR_TYPE == "C") {
            //     var creditList = this.$refs.gridCredit.getDataSource()
            //     creditList.forEach(e => {
            //         if (e.TAC_ABACCTCODE_PK == this.selectedRowDetail.data.TAC_ABACCTCODE_PK) {
            //             this.DRCR_PK = e.PK;
            //         }
            //     });
            // }
            if(this.selectedRowDetail.length > 0)
                this.DRCR_PK = this.selectedRowDetail.data.PK;
            if (!this.DRCR_PK) {
                return this.showNotification(
                    "warning",
                    "some_thing_wrong_with_control_item",
                    "",
                    3000
                );
            }
            this.ctlList.forEach(e => {
                if (e._rowstatus == "u") {
                    console.log('this.DRCR_PK : ' + this.DRCR_PK);
                    e.TFN_EPPAYTRD_PK = this.DRCR_PK;
                }
                this.ctlList_formatNumber("C");
            });
            this.$refs.grdControl.saveData();
            // const dso = {
            //     type: "grid",
            //     selpro: "ac_sel_6060022_control",
            //     updpro: "ac_upd_6060022_control",
            //     para: [
            //         this.DRCR_PK, this.ACC_DRCR_PK, this.DRCR_TYPE 
            //     ],
            //     elname: [
            //         "_rowstatus",
            //         "PK",
            //         "TAC_CARECVD_PK",
            //         "TAC_ABACCTITEM_PK",
            //         "ITEM_CODE",
            //         "ITEM_NAME",
            //         "TABLE_NM",
            //         "TABLE_PK"
            //     ],
            //     data: this.ctlList
            // };
            // const result = await this._dsoCall(dso, "update", false);
            // if (result) {
            //     this.ctlList = result;
            //     this.ctlList_formatNumber("F");
            // }
        },
        async OnUpdatePayCancel() {
            var p_store = "";
            var p_eppayPk = "";
            var p_eppaytrhPk = "";
            var p_paydt = "";
            var rowData = this.$refs.gridPrepare.getSelectRowsData();
            var p_index = 0;
            var p_param = [];
            var i;
            switch (this.txt_Action) {
                case 'PAYMENT':
                    debugger
                    rowData = this.$refs.gridPayable.getSelectRowsData();
                    for (i = 0; i < rowData.length; i++) {
                        p_eppaytrhPk = rowData[i].TFN_EPPAYTRH_PK + "," + p_eppayPk;
                        p_index = p_index + 1;
                    }
                    p_store = "AC_PRO_6055040_CONFM_PAYMENT";
                    p_param = [p_eppaytrhPk, this.sel_Company, p_index];

                    break;
                case "CANCEL":
                    if (this.tabs == 2) {
                        rowData = this.$refs.gridPaid.getSelectRowsData();
                    }
                    if (this.tabs == 1) {
                        rowData = this.$refs.gridPayable.getSelectRowsData();
                    }
                    for (i = 0; i < rowData.length; i++) {
                        p_eppaytrhPk = rowData[i].TFN_EPPAYTRH_PK + "," + p_eppaytrhPk;
                        p_index = p_index + 1;
                    }

                    p_store = "AC_PRO_6055040_CANCEL_PAYMENT";
                    p_param = [p_eppaytrhPk, this.sel_Company, p_index, this.user.PK];
                    break;
                case "UPDATE":
                    rowData = this.$refs.gridPrepare.getSelectRowsData();
                    for (i = 0; i < rowData.length; i++) {
                        p_eppayPk = rowData[i].TFN_EPPAYTR_PK + "," + p_eppayPk;
                        p_index = p_index + 1;
                        p_paydt = rowData[i].PAY_DATE;
                    }
                    p_store = "AC_UPD_6055040_EXT_PAYMENT";
                    p_param = [p_eppayPk, p_index, this.txt_TransPk, this.sel_Company, this.sel_VoucherType, this.sel_Dept, this.user.PK, this.txt_Description, this.txt_LDescription, p_paydt, this.txt_BookRate, this.chk_auto, this.txt_VoucherAuto, this.txt_VoucherNo, this.sel_Bank, this.txt_RecPerson, this.sel_BizPlace];
                    break;
            }

            const dso = {
                type: "process",
                updpro: p_store,
                para: p_param
            };
            const result = await this._dsoCall(dso, "process", false);
            if (result) {

                this.showNotification("success", this.$t("success"), "", 1000);

                switch (this.txt_Action) {
                    case 'PAYMENT':
                        this.tabs = 2;
                        break
                    case "CANCEL":
                        if (this.tabs == 1) {
                            this.tabs = 0;
                        }
                        if (this.tabs == 2) {
                            this.tabs = 1;
                        }
                        break;
                    case "UPDATE":
                        this.tabs = 1;
                        break;
                }
            }
        },
        async OnGetRate(ccy, today = new Date()) {
            return await this._getExchangeRate(this._formatDateToSave(today), this.sel_Company, ccy)
        },
        onCheck() {
            if (this.txt_TransPk == "") {
                this.$refs.alertDialog.showAlert("error", "Error", "Please_choose_Trans_Group");
                return false;
            }
            if (this.user.PK == "") {
                this.$refs.alertDialog.showAlert("error", "Error", "Login_Again");
                return false;
            }
            if (this.txt_Description == "") {
                this.$refs.alertDialog.showAlert("error", "Error", "Description_is_not_null");
                return false;
            }
            if (this.chk_auto == "N" && this.txt_VoucherNo == '') {
                this.$refs.alertDialog.showAlert("error", "Error", "Please_input_voucher_no");
                return false;
            }
            if (this.txt_LDescription == "") {
                this.$refs.alertDialog.showAlert("error", "Error", "Description_Local_is_not_null");
                return false;
            }

            if (this.txt_BookRate == "" || this.txt_BookRate == 0) {
                this.$refs.alertDialog.showAlert("error", "Error", "You_must_type_in_day_ratio", ": " + this.txt_date);
                return false;
            }
            var rowData = this.$refs.gridPrepare.getSelectRowsData();

            if (rowData.length == 0) {
                this.$refs.alertDialog.showAlert("error", "Error", "Please_select_check_SEQ_for_update_payment");
                return false;
            }
            var k = rowData.length;
            if (k > 1) {

                var data_i, data_j, i;

                for (var i = 0; i < rowData.length - 1; i++) {

                    for (var j = i + 1; j < rowData.length; j++) {

                        data_i = rowData[i].PAY_CCY;
                        data_j = rowData[j].PAY_CCY;

                        if (data_i != data_j) {

                            this.$refs.alertDialog.showAlert("error", "Error", "Payments_ccy_not_the_same_of_2_seq", ": " + rowData[i].PK + " / " + rowData[j].PK);
                            return false;
                        }

                        data_i = rowData[i].PAY_RATE;
                        data_j = rowData[i].PAY_RATE;

                        data_i = rowData[i].TCO_BUSPARTNER_PK;
                        data_j = rowData[i].TCO_BUSPARTNER_PK;

                        if (data_i != data_j) {
                            this.$refs.alertDialog.showAlert("error", "Error", "Customer_not_the_same_of_2_seq", ": " + rowData[i].PK + " / " + rowData[j].PK);
                            return false;
                        }
                    }
                }
            }
            return true;
        },
        openPartnerDialog(type) {
            this.partnerDialogType = type;
            this.$refs.partnerDialog.dialogIsShow = true;
        },
        cellControlDblClick(row) {

            this.selectedRow = {
                ...row
            };
            if (this.selectedRow.data.TAC_ABACCTITEM_PK == "-1") {
                this.openPartnerDialog("control");
            } else if (this.selectedRow.data.TAC_ABACCTITEM_PK == "-2") {
                this.$refs.refPLCenter.dialogIsShow = true;
            } else if (this.selectedRow.data.TAC_ABACCTITEM_PK == "-3") {} else if (this.selectedRow.data.ITEM_ALIAS == "DEPOSIT ACCOUNT NO") {
                this.dynamicHeader = this.BuildDynamicHeader("TAC_ABDEPOMT");
                this.dialogTitle = this.$t("bank_deposit_list");
                this.codeLabel = this.$t("bank_id");
                this.nameLabel = this.$t("bank_name");
                this.procedure = "ac_sel_tac_abdepomt_dialog";
                this.moreParas = [
                    this.selectedRowDetail.data.TAC_ABACCTCODE_PK,
                    this.selectedRowDetail.data.CCY
                ];
                this.autoSearch = true;
                this.$refs.refDynamicDialog.dialogIsShow = true;

            } else if (this.selectedRow.data.ITEM_ALIAS == "BENEFICIARY BANK") {
                this.dynamicHeader = this.BuildDynamicHeader("TAC_BFBENEFICIARY");
                this.dialogTitle = this.$t("bank_beneficiary_list");
                this.codeLabel = this.$t("account_no");
                this.nameLabel = this.$t("bank_name");
                this.procedure = "ac_sel_bfbeneficiary_dialog";
                this.moreParas = [this.mstData.TCO_BUSPARTNER_PK];
                this.autoSearch = true;
                this.$refs.refDynamicDialog.dialogIsShow = true;

            } else if (this.selectedRow.data.ITEM_ALIAS == "BIZ PLACE") {
                this.dynamicHeader = this.BuildDynamicHeader("TCO_BUSPLACE");
                this.dialogTitle = this.$t("biz_place_list");
                this.codeLabel = this.$t("location_id");
                this.nameLabel = this.$t("location_name");
                this.procedure = "ac_sel_bizplace_dialog";
                this.moreParas = null;
                this.autoSearch = true;
                this.$refs.refDynamicDialog.dialogIsShow = true;

            } else if (this.selectedRow.data.IN_TYPE == "C") {
                this.dialogTitle = this.selectedRow.data.ITEM_ALIAS + " List";
                const temp = this.selectedRow.data.ITEM_ALIAS.split(" ");
                this.codeLabel = temp[0] + " CODE";
                this.nameLabel = temp[0] + " NAME";
                this.dynamicHeader = this.BuildDynamicHeader("TAC_ABITEMCODE");
                this.procedure = "ac_sel_tac_abitemcode_dialog";
                this.moreParas = [this.selectedRow.data.ITEM_ALIAS];
                this.autoSearch = true;
                this.$refs.refDynamicDialog.dialogIsShow = true;

            } else if (this.selectedRow.data.ITEM_ALIAS == "EMPLOYEE NAME") {
                this.dialogTitle = this.$t("employee_list");
                const temp = this.selectedRow.data.ITEM_ALIAS.split(" ");
                this.codeLabel = temp[0] + " ID";
                this.nameLabel = temp[0] + " NAME";
                this.dynamicHeader = this.BuildDynamicHeader("TAC_EMPLOYEE_ADV");
                this.procedure = "ac_sel_employee_adv";
                this.autoSearch = false;
                this.$refs.refDynamicDialog.dialogIsShow = true;

            } else if (this.selectedRow.data.ITEM_ALIAS == "NOTE MASTER") {
                this.dialogTitle = this.$t("note_master_list");
                this.codeLabel = this.$t("note_no");
                this.nameLabel = this.$t("publisher");
                this.dynamicHeader = this.BuildDynamicHeader("TAC_NOTE_MST");
                this.procedure = "ac_sel_note_master";
                this.dynamicFromDate = "20200101";
                this.moreParas = [this.mstData.TCO_BUSPARTNER_PK];
                this.autoSearch = false;
                this.$refs.refDynamicDialog.dialogIsShow = true;
            } else if (this.selectedRow.data.ITEM_ALIAS == 'APPLY INVOICE') {
                console.log(this.mstData);
                this.accountItem = {
                    PK: this.selectedRowDetail.data.TAC_ABACCTCODE_PK,
                    CODE: this.selectedRowDetail.data.ACCD,
                    NAME: this.selectedRowDetail.data.ACNM
                };
                this.PartnerItem = {
                    PK: this.TCO_BUSPARTNER_PK,//this.mstData.TCO_BUSPARTNER_PK,
                    CODE: this.PARTNER_ID,
                    NAME: this.PARTNER_NAME
                };
                this.getCcy = this.selectedRowDetail.data.CCY;
                this.multiSelectMode = false;
                this.$refs.ctrlapplyinvoice.dialogIsShow = true;
            } else if (this.selectedRow.data.ITEM_ALIAS == "BUDGET TYPE") {
                this.dynamicHeader = this.BuildDynamicHeader("BUDGET_TYPE");
                this.dialogTitle = this.$t("budget_type");
                this.codeLabel = this.$t("budget_nm");
                this.nameLabel = this.$t("budget_cd");
                this.procedure = "AC_SEL_BUDGETTYPE_POP";
                this.moreParas = [this.mstData.TAC_ABTRTYPE_PK, this.selectedRowDetail.data.TAC_ABACCTCODE_PK];
                this.autoSearch = true;
                this.$refs.refDynamicDialog.dialogIsShow = true;

            }

        },
        returnApplyInvoiceInfo(item) {
            for (let i = 0; i < this.ctlList.length; i++) {
                var ctlList_ITEM_ALIAS = this.ctlList[i].ITEM_ALIAS;
                if (ctlList_ITEM_ALIAS == 'INVOICE DATE') {
                    this.ctlList[i].ITEM_CODE = item.INVOICE_DATE2;
                } else if (ctlList_ITEM_ALIAS == 'INVOICE NO') {
                    this.ctlList[i].ITEM_CODE = item.INVOICE_NO;
                } else if (ctlList_ITEM_ALIAS == 'SERIAL NO') {
                    this.ctlList[i].ITEM_CODE = item.SERIAL_NO;
                } else if (ctlList_ITEM_ALIAS == 'APPLY INVOICE') {
                    this.ctlList[i].ITEM_CODE = item.INVOICE_NO + ' [ ' + item.CCY + ' ][ ' + item.END_TRANS_AMT2 + ' ]';
                } else if(ctlList_ITEM_ALIAS == 'VOUCHER NO'){
                    this.ctlList[i].ITEM_CODE =  item.VOUCHER_NO;
                }else if (this.ctlList[i].TAC_ABACCTITEM_PK == "-1") {
                    this.ctlList[i].ITEM_CODE = item.PARTNER_ID;
                    this.ctlList[i].ITEM_NAME = item.PARTNER_NAME;
                    this.ctlList[i].TABLE_NM = "TCO_BUSPARTNER";
                    this.ctlList[i].TABLE_PK = item.PK;
                }
                if (this.ctlList[i]._rowstatus !== "i") {

                    this.ctlList[i]._rowstatus = "u";
                }
            }
        },
        mappingTransType(item) {
            if (item) {
                this.txt_TransNm = item.trans.TR_TYPE + " - " + item.trans.TR_TPNM;
                this.txt_TransCd = item.trans.TR_TYPE;
                this.txt_TransPk = item.trans.PK;
            }
        },
        callBackDynamicDialog(item) {
            const idx = this.ctlList.findIndex(
                x => x.PK === this.selectedRow.data.PK
            );
            if (idx > -1) {
                this.ctlList[idx].ITEM_CODE = item.CODE;
                this.ctlList[idx].ITEM_NAME = item.NAME;
                this.ctlList[idx].TABLE_NM = item.TABLE_NM;
                this.ctlList[idx].TABLE_PK = item.PK;
                if (this.ctlList[idx]._rowstatus !== "i") {
                    this.ctlList[idx]._rowstatus = "u";
                }
            }
        },
        async RowEditDrCr(newData, value, currentRowData, DrCrType, ColsNm) {
            //newData._rowstatus = 'I'; 
            //console.log(newData);
            //console.log(value);
            //console.log(currentRowData);   
            if (ColsNm == "CCY") {
                newData.CCY = value;
                await this.OnGetRate(value, this.dt_dttrs).then(data => {

                    if (DrCrType == 'CR') {
                        this.$refs.gridCredit.setCellValue('CCY', value, currentRowData.PK);
                        this.$refs.gridCredit.setCellValue('TR_RATE', data, currentRowData.PK);

                        var _book_cr_amt = Math.round((currentRowData.TR_AMT * data) / currentRowData.BK_RATE, 2);
                        this.$refs.gridCredit.setCellValue('BOOK_AMT', _book_cr_amt, currentRowData.PK);
                    }
                    if (DrCrType == 'DR') {
                        this.$refs.gridDebit.setCellValue('CCY', value, currentRowData.PK);
                        this.$refs.gridDebit.setCellValue('TR_RATE', data, currentRowData.PK);
                        var _book_dr_amt = Math.round((currentRowData.TR_AMT * data) / currentRowData.BK_RATE, 2);
                        this.$refs.gridDebit.setCellValue('BOOK_AMT', _book_dr_amt, currentRowData.PK);
                    }
                });
            }

            if (ColsNm == "TR_RATE") {

                {
                    newData.TR_RATE = value;
                    newData.BOOK_AMT = ((currentRowData.TR_AMT * value) / currentRowData.BK_RATE).toFixed(this.precision);
                }
            }

            if (ColsNm == "TR_AMT") {
                {
                    newData.TR_AMT = value;
                    newData.BOOK_AMT = ((newData.TR_AMT * currentRowData.TR_RATE) / currentRowData.BK_RATE).toFixed(this.precision);
                }
            }
        },
        BuildDynamicHeader(p_table_nm) {
            self = this;
            let header = [];
            if (p_table_nm == "TAC_BFBENEFICIARY") {
                header = [{
                        dataField: "CODE",
                        caption: this.$t("account_no")
                    },
                    {
                        dataField: "NAME",
                        caption: this.$t("bank_name")
                    },
                    {
                        dataField: "PARTNER_NAME",
                        caption: this.$t("partner_name")
                    },
                    {
                        dataField: "CCY",
                        caption: this.$t("ccy")
                    },
                    {
                        dataField: "BRANCH",
                        caption: this.$t("branch")
                    }
                ];
                return header;
            } else if (p_table_nm == "TCO_BUSPLACE") {
                header = [{
                        dataField: "CODE",
                        caption: this.$t("location_id")
                    },
                    {
                        dataField: "NAME",
                        caption: this.$t("location_name")
                    }
                ];
                return header;
            } else if (p_table_nm == "TAC_ABITEMCODE") {
                header = [{
                        dataField: "CODE",
                        caption: this.codeLabel
                    },
                    {
                        dataField: "NAME",
                        caption: this.nameLabel
                    }
                ];
                return header;
            } else if (p_table_nm == "TAC_EMPLOYEE_ADV") {
                header = [{
                        dataField: "ORG_NM",
                        caption: this.$t("organization_name")
                    },
                    {
                        dataField: "CODE",
                        caption: this.$t("employee_id")
                    },
                    {
                        dataField: "NAME",
                        caption: this.$t("full_name")
                    },
                    {
                        dataField: "FULL_FNAME",
                        caption: this.$t("full_fname")
                    },
                    {
                        dataField: "JOIN_DT",
                        caption: this.$t("join_date")
                    },
                    {
                        dataField: "PL_NM",
                        caption: this.$t("pl_name")
                    }
                ];
                return header;
            } else if (p_table_nm == "TAC_ABDEPOMT") {
                header = [{
                        dataField: "CODE",
                        caption: this.codeLabel
                    },
                    {
                        dataField: "NAME",
                        caption: this.nameLabel
                    },
                    {
                        dataField: "ACCOUNT_NO",
                        caption: this.$t("account_no")
                    },
                    {
                        dataField: "CCY",
                        caption: this.$t("ccy")
                    },
                    {
                        dataField: "BRANCH",
                        caption: this.$t("branch")
                    }
                ];
                return header;
            } else if (p_table_nm == "TAC_NOTE_MST") {
                header = [{
                        dataField: "CODE",
                        caption: this.$t("note_no")
                    },
                    {
                        dataField: "TR_DATE",
                        caption: this.$t("trans_date"),
                        dataType: "date",
                        format: this.curLang.DATE_FORMAT
                    },
                    {
                        dataField: "TR_BOOKAMT",
                        caption: this.$t("amount"),
                        customizeText: function ({
                            value
                        }) {
                            return `${self._formatNumber(value, 0)}`;
                        }
                    },
                    {
                        dataField: "PARTNER_ID",
                        caption: this.$t("partner_id")
                    },
                    {
                        dataField: "PARTNER_NAME",
                        caption: this.$t("partner_name")
                    },
                    {
                        dataField: "PUBLISHER",
                        caption: this.$t("publisher")
                    },
                    {
                        dataField: "NAME",
                        caption: this.$t("issue_date"),
                        dataType: "date",
                        format: this.curLang.DATE_FORMAT
                    },
                    {
                        dataField: "EXPIRATION_DATE",
                        caption: this.$t("expired_date"),
                        dataType: "date",
                        format: this.curLang.DATE_FORMAT
                    }
                ];
                return header;
            } else if (p_table_nm == "BUDGET_TYPE") {
                header = [{
                        dataField: "INOUT_NAME",
                        caption: this.$t("inout_nm")
                    },
                    {
                        dataField: "BUDGET_CODE",
                        caption: this.$t("budget_cd")
                    },
                    {
                        dataField: "BUDGET_NM",
                        caption: this.$t("budget_nm")
                    },
                    {
                        dataField: "DESCRIPTION_NM",
                        caption: this.$t("description")
                    }
                ];
                return header;
            }
        },
        callBackPLCenter(item) {
            this.ctlList = this.$refs.grdControl.getDataSource();
            if (this.selectedRow.data.TAC_ABACCTITEM_PK == "-2") {
                const idx = this.ctlList.findIndex(
                    x => x.PK === this.selectedRow.data.PK
                );

                if (idx > -1) {
                    this.ctlList[idx].ITEM_CODE = item.CODE;
                    this.ctlList[idx].ITEM_NAME = item.NAME;
                    this.ctlList[idx].TABLE_NM = "TAC_ABPL";
                    this.ctlList[idx].TABLE_PK = item.PK;
                    if (this.ctlList[idx]._rowstatus !== "i") {
                        this.ctlList[idx]._rowstatus = "u";
                    }
                }
            }
        },
        async OnPrint() {
            var rows = this.$refs.gridPaid.getSelectRowsData();
            if (rows.length == 0) {
                this.$refs.alertDialog.showAlert("error", "Error", "Please_Choose_Seq_To_Print_Report_PV");
                return;
            }
            var seq = rows[0].TAC_HGTRH_PK;
            var company_info = this.cbo_Company.find(x => x.PK == this.sel_Company);
            const lst_print_amt_info = await this._getCommonCode("TPS0055", 0);
            const print_amt_info = lst_print_amt_info.find(x => x.DEF_YN == "Y");
            const lst_CIRCULARS = await this._getCommonCode("AC150001", 0);
            const CIRCULARS_info = lst_CIRCULARS[0].CODE;
            var report_info = this.cbo_Report.find(x => x.CODE == this.sel_Report);
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "GFQC0016/" + this.sel_Report;
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR); 
                return;
            }
            var R_FILE_TYPE = ".xlsx";
            var param = [{
                P_RPT_ID: report_info.VAL1,
                P_RPT_URL: report_info.VAL2,
                P_RPT_FILE: report_info.VAL3,
                P_COMP_ID: company_info.PARTNER_ID,
                P_COMP_NM: company_info.TEXT,
                P_COMP_TAX: company_info.TAX_CODE,
                P_COMP_ADD: company_info.ADDR2,
                P_COMPANY: this.sel_Company,
                P_SEQ: seq,
                P_CIRCULARS: CIRCULARS_info,
                P_PRINT_AMOUNT: print_amt_info.CODE,
                P_BOOK_CCY: this.txt_BookCcy,
                P_FILE_TYPE: R_FILE_TYPE,
            }];
            var file_nm = report_info.VAL3 + "_" + this.user.USER_ID + R_FILE_TYPE;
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
        }

    }
};
/*==================================================================== END export default  ========================================================================================*/
</script><!-- === vng-154 dvg ===-->
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
