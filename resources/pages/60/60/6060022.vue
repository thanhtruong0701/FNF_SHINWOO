<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters class="pt-1">
        <v-col cols="12">
            <v-card>
                <v-row dense align="center" justify="space-between" class="">
                    <v-col cols="3" class="pl-10">
                        <div class="d-flex">
                             <GwRadioGroup slot="8" row :items="radioGroups" v-model="rd_GroupTabs" />
                            <!-- <v-radio-group dense v-model="rd_GroupTabs" row hide-details hidden>
                                <v-radio :label='$t("method")' value="0"></v-radio>
                                <v-radio :label='$t("process")' value="1"></v-radio>
                                <v-radio :label='$t("receive")' value="2"></v-radio>
                            </v-radio-group>-->
                        </div>
                    </v-col>
                    <v-col cols="5">
                        <div class="d-flex justify-end">
                            <!-- <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="onClick('SEARCH')" /> -->
                            <BaseButton icon_type="popup" :btn_text="$t('get_ar')" :disabled="btnGetAr" @onclick="onClick('GETAR')" />
                            <BaseButton icon_type="update" :btn_text="$t('update')" :disabled="btnUpdate" @onclick="onClick('UPDATE')" />
                            <BaseButton icon_type="confirm" :btn_text="$t('receive')" :disabled="btnReceive" @onclick="onClick('RECEIVE')" />
                            <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="btnCancel" @onclick="onClick('CANCEL')" />
                            <BaseButton :icon_type="btnReportIco" :btn_text="btnReportNM" :disabled="isProcessing" @onclick="onClick('PRINT')" />

                        </div>
                    </v-col> 
                </v-row>
                <v-row dense class="pl-2 pr-2" align="center">
                    <v-col cols="2">
                        <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('biz_place')" v-model="sel_BizPlace" :lstData="cbo_BizPlace" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="1">
                        <BaseSelect :label="$t('voucher_type')" v-model="sel_VoucherType" :lstData="cbo_VoucherType" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="1" class="py-0 px-0 pt-1"> 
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
                <v-row dense class=" pr-2 pl-2 py-0" align="center">
                    <v-col cols="1">
                        <BaseDatePicker start :label="$t('paydatr_to')" v-model="dt_RecFr" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker default :label="$t('paydatr_fr')" v-model="dt_RecTo" />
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
                        <BaseInput :label="$t('partner')" v-model="txt_CusNm" @dblClick="$refs.partnerDialog.dialogIsShow = true" mandatory>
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
                        <BaseInput :label="$t('deditaccount')" v-model="txt_AccNm" @dblClick="$refs.accountDialog.dialogIsShow = true" :disabled="true">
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
                    <v-col cols="1">
                        <BaseInput :label="$t('book_rate')" v-model="txt_BookRate" number readonly />
                    </v-col>
                </v-row>
                <v-row dense class=" pr-2 pl-2 pa-1 " align="center">

                    <v-col cols="4">
                        <BaseInput :label="$t('description')" v-model="txt_Description" mandatory />
                    </v-col>
                    <v-col cols="3">
                        <BaseInput :label="$t('local_desc')" v-model="txt_LDescription" mandatory />
                    </v-col>
                    <v-col cols="5">
                        <v-row align="center" justify="space-between" no-gutters>
                            <v-col md="4">
                                <BaseSelect :label="$t('method')" v-model="sel_Method" :lstData="cbo_Method" item-text="NAME" item-value="CODE" mandatory />
                            </v-col>
                            <v-col md="2" class="pl-2">
                                <BaseSelect :label="$t('ccy')" v-model="sel_Ccy" :lstData="cbo_Ccy" item-text="CODE" item-value="CODE" mandatory />
                            </v-col>
                            <v-col md="2" class="pl-2">
                                <BaseInput :label="$t('recv/ar rate')" v-model="txt_RecRate" number mandatory />
                            </v-col>
                            <v-col md="4" class="pl-2">
                                <BaseSelect :label="$t('bank')" v-model="sel_Bank" :lstData="cbo_Bank" item-text="BANK_ID" item-value="PK" mandatory />
                            </v-col>
                        </v-row>
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row no-gutters class="pt-3">
        <v-col cols="4" dense>
            <v-btn-toggle v-model="tabs" mandatory active-class="blue white--text" dense>
                <v-btn dense>
                    {{$t("receive_method")}}
                </v-btn>
                <v-btn dense>
                    {{$t("process_t_account")}}
                </v-btn>
                <v-btn dense>
                    {{$t("review_receive")}}
                </v-btn>
            </v-btn-toggle>
        </v-col>
        <v-spacer />
        <div v-if="tabs==0" class="d-flex pr-1">
            <BaseInput :label="$t('total_trans')" mandatory v-model="txt_total_trans" number="2"/>
        </div>
    </v-row>
    <v-row dense v-show="tabs == 0">
        <v-col cols="12" class="pa-1">
            <DataGridView ref="gridMethod" :header="[  
                                      {  dataField: '',              caption: this.$t('ar'),
                                        columns: [
                                                    {  dataField: 'PK',                 caption: this.$t('seq') , allowEditing: false },
                                                    {  dataField: 'TR_DATE',            caption: this.$t('tr_date') , allowEditing: false, dataType: 'date' }, 
                                                    {  dataField: 'TR_CCY',             caption: this.$t('tr_ccy') , allowEditing: false },
                                                    {  dataField: 'TR_RATE',            caption: this.$t('tr_rate') , allowEditing: false, dataType: 'number'    },
                                                    {  dataField: 'TR_FAMT',            caption: this.$t('tr_famt') , allowEditing: false , dataType: 'number', formatFloat: 2, summaryType: 'sum',  },
                                                    {  dataField: 'TR_AMT',             caption: this.$t('tr_amt') , allowEditing: false, dataType: 'number', summaryType: 'sum'   },
                                                ]},
                                      {  dataField: '',              caption: this.$t('recv'),
                                        columns: [
                                                    {  dataField: 'RECV_TYPE',          caption: this.$t('recv_type') , allowEditing: true, 
                                                                                        lookup: { displayExpr: 'NAME', valueExpr: 'CODE', dataSource: this.cbo_MethodGrid },  
                                                                                        setCellValue(newData, value, currentRowData) {RowEdit(newData, value, currentRowData, 'RECV_TYPE')}
                                                                                            },
                                                    {  dataField: 'RECV_DATE',          caption: this.$t('recv_date') , allowEditing: true, dataType: 'date',
                                                                                        setCellValue(newData, value, currentRowData) {RowEdit(newData, value, currentRowData, 'RECV_DATE')} },  
                                                    {  dataField: 'RECV_CCY',           caption: this.$t('recv_ccy') , allowEditing: true,
                                                                                        lookup: { displayExpr: 'CODE', valueExpr: 'CODE', dataSource: this.cbo_Ccy}, 
                                                                                        setCellValue(newData, value, currentRowData) {RowEdit(newData, value, currentRowData, 'RECV_CCY')}   
                                                    },
                                                    {  dataField: 'RECV_RATE',          caption: this.$t('recv_rate') , allowEditing: true, dataType: 'number'  },
                                                    {  dataField: 'RECV_FAMT',          caption: this.$t('recv_famt') , allowEditing: true, dataType: 'number' , formatFloat: 2, summaryType: 'sum'   },

                                                    {  dataField: 'RECV_AMT',           caption: this.$t('recv_amt') , allowEditing: false, dataType: 'number', summaryType: 'sum' },
                                                ]},
                                      {  dataField: 'DIFF',               caption: this.$t('diff') , allowEditing: false, dataType: 'number', summaryType: 'sum'   },
                                      {  dataField: 'FGED_YN',            caption: this.$t('fged_yn') , allowEditing: false    },
                                      {  dataField: 'BK_RATE',            caption: this.$t('bk_rate') , allowEditing: true, dataType: 'number' , 
                                                                        setCellValue(newData, value, currentRowData) {RowEdit(newData, value, currentRowData, 'BK_RATE')}     },
                                      {  dataField: 'VOUCHERNO',          caption: this.$t('voucherno') , allowEditing: false },
                                      {  dataField: 'INVOICE_NO',         caption: this.$t('invoice_no') , allowEditing: false },
                                      {  dataField: 'TAC_BFDEPOMT_PK',         caption: this.$t('bank_id') , allowEditing: true, width:200, 
                                                                          lookup: { displayExpr: 'BANK_ID', valueExpr: 'PK', dataSource: this.cbo_Bank_grid}  },

                                      {  dataField: 'VAT_ACCOUNT',         caption: this.$t('vat_account') , allowEditing: false },
                                       {  dataField: '',              caption: this.$t('fee'),
                                        columns: [
                                                    {  dataField: 'BANK_TR_CCY',             caption: this.$t('bank_tr_ccy') , allowEditing: true,
                                                                                            lookup: { displayExpr: 'CODE', valueExpr: 'CODE', dataSource: this.cbo_Ccy},   
                                                                                        setCellValue(newData, value, currentRowData) {RowEdit(newData, value, currentRowData, 'BANK_TR_CCY')}},
                                                    {  dataField: 'BANK_TR_RATE',            caption: this.$t('bank_tr_rate') , allowEditing: true, dataType: 'number',
                                                                                            setCellValue(newData, value, currentRowData) {RowEdit(newData, value, currentRowData, 'BANK_TR_RATE')}    },
                                                    {  dataField: 'BANK_FEE_AMT',       caption: this.$t('bank_fee_famt') , allowEditing: true, dataType: 'number'  ,  formatFloat: 2, summaryType: 'sum',
                                                                                        setCellValue(newData, value, currentRowData) {RowEdit(newData, value, currentRowData, 'BANK_FEE_AMT')}   },
                                                    {  dataField: 'BANK_FEE_FAMT',        caption: this.$t('bank_fee_amt') , allowEditing: true, dataType: 'number'  ,  formatFloat: 0, summaryType: 'sum', 
                                                                                        setCellValue(newData, value, currentRowData) {RowEdit(newData, value, currentRowData, 'BANK_FEE_FAMT')}   },
                                                    {  dataField: 'BANK_TAX_RATE',       caption: this.$t('bank_fee_rate') , allowEditing: true, dataType: 'number'  ,
                                                                                        lookup: { displayExpr: 'NAME', valueExpr: 'CODE', dataSource: this.cbo_tax_rate},   
                                                                                        setCellValue(newData, value, currentRowData) {RowEdit(newData, value, currentRowData, 'BANK_TAX_RATE')}  },
                                                    {  dataField: 'BANK_FEE_VAT_AMT',   caption: this.$t('bak_fee_vat_famt') , allowEditing: true, dataType: 'number', formatFloat: 2, summaryType: 'sum'   },
                                                    {  dataField: 'BANK_FEE_VAT_FAMT',    caption: this.$t('bak_fee_vat_amt') , allowEditing: true, dataType: 'number', formatFloat: 0, summaryType: 'sum'    },
                                                    {  dataField: 'OTHER_FEE_AMT',   caption: this.$t('other_fee_famt') , allowEditing: true, dataType: 'number' , formatFloat: 2, summaryType: 'sum',
                                                                                            setCellValue(newData, value, currentRowData) {RowEdit(newData, value, currentRowData, 'OTHER_FEE_AMT')}    },  
                                                    {  dataField: 'OTHER_FEE_FAMT',    caption: this.$t('other_fee_amt') , allowEditing: true, dataType: 'number' , formatFloat: 0, summaryType: 'sum', 
                                                                                            setCellValue(newData, value, currentRowData) {RowEdit(newData, value, currentRowData, 'OTHER_FEE_FAMT')}    },
                                            ]}
                                  ]" :max_height="limitHeight" @cellDblClick="cellDblClickgridMethod" @onSelectionDataChanged='onChangGridMethod' select_mode="Multiple" sel_procedure="AC_SEL_6060022_RECV_METHOD" @callSaveResult="afterSave" @setDataSource="afterLoad" :filter_paras="[sel_Company, txt_Seq, dt_RecFr, dt_RecTo, txt_CusPk, txt_VoucherNo, txt_PLPk, txt_TAC_CARECV_PK]" upd_procedure="AC_UPD_6060022_RECV_METHOD" :update_paras="['RECV_TYPE', 'RECV_DATE', 'RECV_CCY', 'RECV_RATE', 'RECV_FAMT', 'RECV_AMT', 'FGED_YN', 
                                  'TAC_CARECV_PK', 'TAC_HGTRD_PK', 'BK_RATE', 'CONFIRM_YN', 'TAC_BFDEPOMT_PK'
                                  ,'TAC_ABACCTCODE_PK_VAT', 'BANK_FEE_FAMT', 'BANK_FEE_AMT', 'BANK_TAX_RATE', 
                                  'BANK_FEE_VAT_FAMT', 'BANK_FEE_VAT_AMT','BANK_TR_RATE', 'BANK_TR_CCY', 'OTHER_FEE_AMT', 'OTHER_FEE_FAMT']" />

        </v-col>
    </v-row>
    <v-row dense v-show="tabs == 1">
        <v-col cols="12" class="pa-1">
            <div class="d-flex" style="align-self: flex-start;">
                <div style="align-self: flex-start;">
                    <BaseButton :icon_type="btnProcess" :btn_text="$t('process')" btn_type='icon' :disabled="isProcessing" @onclick="onDisplayTab('PROCESS')" />
                </div>
                <span v-show="showProcess">
                    <DataGridView ref="gridProcess" :header="[  

                                      {  dataField: 'VOUCHER_TYPE',       caption: this.$t('voucher_type') , allowEditing: false }, 
                                      {  dataField: 'VOUCHERNO',          caption: this.$t('voucherno') , allowEditing: false },
                                      {  dataField: 'TR_DATE',            caption: this.$t('tr_date') , allowEditing: false, dataType: 'date'  },
                                      {  dataField: 'TOT_AMT',            caption: this.$t('tot_amt') , allowEditing: false , dataType: 'number'  },
                                      {  dataField: 'REMARK',             caption: this.$t('remark') , allowEditing: false  },
                                      {  dataField: 'REMARK2',            caption: this.$t('remark2') , allowEditing: false }, 

                                  ]" :max_height="limitHeightProcess" @cellClick="onCellClick" @setDataSource="afterLoadProcess" select_mode="Multiple" sel_procedure="AC_SEL_6060022_PROCESS_T_ACC" :filter_paras="[sel_Company, txt_Seq, dt_RecFr, dt_RecTo, txt_CusPk, txt_VoucherNo, txt_PLPk, this.rd_GroupTabs, this.sel_BizPlace]" />
                </span>
            </div>
        </v-col>
    </v-row>
    <!-- Table -->
    <v-row align="center" justify="center" dense v-show="tabs == 1">
        <v-col :cols="dtlGridCols">
            <div class="d-flex">
                <v-card tile>
                    <v-row dense align="start" justify="space-between">
                        <v-col :cols="bigCol">
                            <div class="d-flex flex-column">
                                <div class="d-flex flex-column">
                                    <div class="d-flex justify-end mb-2">
                                        <BaseButton :icon_type="btnDebit" :btn_text="$t('debit')" btn_type='icon' :disabled="isProcessing" @onclick="onDisplayTab('DEBIT')" />
                                        <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="isProcessing" @onclick="onClick('NEW_DEBIT')" />
                                        <BaseButton icon_type="update" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClick('UPDATE_DEBIT')" />
                                        <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClick('DELETE_DEBIT')" />
                                        <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="toggleCtl">
                                            <v-icon>{{ showCtl ? 'mdi-skip-previous' : 'mdi-skip-next'}}</v-icon>
                                        </v-btn>
                                    </div>
                                    <span v-show="showDebit">
                                        <DataGridView ref="gridDebit" :header="[  

                                    {  dataField: 'TYPE_REF',       caption: this.$t('type_ref') , allowEditing: true }, 
                                      {  dataField: 'ACCD',       caption: this.$t('account_code') , allowEditing: true }, 
                                      {  dataField: 'ACNM',        caption: this.$t('account_name') , allowEditing: true },
                                      {  dataField: 'CCY',         caption: this.$t('ccy') , allowEditing: true,  
                                            lookup: { displayExpr: 'CODE', valueExpr: 'CODE', dataSource: this.cbo_Ccy}, 
                                            setCellValue(newData, value, currentRowData) {RowEditDrCr(newData, value, currentRowData, 'DR','CCY')}  },
                                      {  dataField: 'TR_RATE',     caption: this.$t('rate') , allowEditing: true , dataType: 'number',  
                                            setCellValue(newData, value, currentRowData) {RowEditDrCr(newData, value, currentRowData, 'DR','TR_RATE')}},
                                      {  dataField: 'TR_AMT',      caption: this.$t('amt_trans') , allowEditing: true , dataType: 'number',  formatFloat: 2, 
                                            setCellValue(newData, value, currentRowData) {RowEditDrCr(newData, value, currentRowData, 'DR','TR_AMT')}  },
                                      {  dataField: 'BOOK_AMT',    caption: this.$t('amt_book') , allowEditing: true , dataType: 'number' },
                                      {  dataField: 'REMARK',      caption: this.$t('description') , allowEditing: true }, 
                                      {  dataField: 'REMARK2',     caption: this.$t('local_description') , allowEditing: true  }]" @setDataSource="afterSaveCrt" :max_height="limitHeightRightHiden" select_mode="Multiple" @cellDblClick="onCellGrdDebitClick" @cellClick="OnCellDRCR" sel_procedure="AC_SEL_6060022_DTL" :filter_paras="[this.MST_PK, 'D']" upd_procedure="AC_UPD_6060022_DTL" :update_paras="[
                                          'PK',
                                          'TAC_ABACCTCODE_PK',
                                          'TYPE_REF',
                                          'CCY',
                                          'TR_RATE',
                                          'TR_AMT',
                                          'BOOK_AMT',
                                          'REMARK',
                                          'REMARK2',
                                          'TAC_CARECVH_PK',
                                          'DRCR_ORD',
                                          'DRCR_TYPE',
                                          'TFN_EPPAY_PK',
                                          'TCO_COMPANY_PK',
                                          'FGED_YN',
                                          'BK_RATE',
                                          'TAC_CARECVTR_PK'
                                          ]" />
                                    </span>
                                </div>
                                <div class="d-flex flex-column">
                                    <div class="d-flex justify-end">
                                        <BaseButton :icon_type="btnCredit" :btn_text="$t('credit')" btn_type='icon' :disabled="isProcessing" @onclick="onDisplayTab('CREDIT')" />
                                        <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="isProcessing" @onclick="onClick('NEW_CREDIT')" />
                                        <BaseButton icon_type="update" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClick('UPDATE_CREDIT')" />
                                        <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClick('DELETE_CREDIT')" />
                                        <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="toggleCtl">
                                            <v-icon>{{ showCtl ? 'mdi-skip-previous' : 'mdi-skip-next'}}</v-icon>
                                        </v-btn>
                                    </div>
                                    <span v-show="showCredit">
                                        <DataGridView ref="gridCredit" :header="[  
                                    {  dataField: 'TYPE_REF',       caption: this.$t('type_ref') , allowEditing: true }, 
                                                {  dataField: 'ACCD',       caption: this.$t('account_code') , allowEditing: true }, 
                                                {  dataField: 'ACNM',        caption: this.$t('account_name') , allowEditing: true },
                                                {  dataField: 'CCY',         caption: this.$t('ccy') , allowEditing: true,
                                                     lookup: { displayExpr: 'CODE', valueExpr: 'CODE', dataSource: this.cbo_Ccy}, 
                                                    setCellValue(newData, value, currentRowData) {RowEditDrCr(newData, value, currentRowData, 'CR','CCY')}  },
                                                {  dataField: 'TR_RATE',     caption: this.$t('rate') , allowEditing: true , dataType: 'number' ,  
                                                    setCellValue(newData, value, currentRowData) {RowEditDrCr(newData, value, currentRowData, 'CR','TR_RATE')}},
                                                {  dataField: 'TR_AMT',      caption: this.$t('amt_trans') , allowEditing: true , dataType: 'number'  ,  formatFloat: 2,  
                                                    setCellValue(newData, value, currentRowData) {RowEditDrCr(newData, value, currentRowData, 'CR','TR_AMT')}  },
                                                {  dataField: 'BOOK_AMT',    caption: this.$t('amt_book') , allowEditing: true , dataType: 'number' },
                                                {  dataField: 'REMARK',      caption: this.$t('description') , allowEditing: true }, 
                                                {  dataField: 'REMARK2',     caption: this.$t('local_description') , allowEditing: true  },
                                              ]" :max_height="limitHeightRightHiden" select_mode="Multiple" @setDataSource="afterSaveCrt" sel_procedure="AC_SEL_6060022_DTL" :filter_paras="[this.MST_PK, 'C']" @cellDblClick="onCellGrdCreditClick" @cellClick="OnCellDRCR" upd_procedure="AC_UPD_6060022_DTL" :update_paras="[
                                                  'PK',
                                                  'TAC_ABACCTCODE_PK',
                                                  'TYPE_REF',
                                                  'CCY',
                                                  'TR_RATE',
                                                  'TR_AMT',
                                                  'BOOK_AMT',
                                                  'REMARK',
                                                  'REMARK2',
                                                  'TAC_CARECVH_PK',
                                                  'DRCR_ORD',
                                                  'DRCR_TYPE',
                                                  'TFN_EPPAY_PK',
                                                  'TCO_COMPANY_PK',
                                                  'FGED_YN',
                                                  'BK_RATE',
                                                  'TAC_CARECVTR_PK'
                                                  ]" />
                                    </span>
                                </div>
                            </div>
                        </v-col>
                        <v-col v-show="showCtl" :cols="smallCol">
                            <div class="d-flex flex-column">
                                <div class="d-flex align-center justify-space-between">
                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="toggleCtl">
                                        <v-icon v-if="showCtl">{{ showCtl ? 'mdi-skip-previous' : 'mdi-skip-next'}}</v-icon>
                                    </v-btn>
                                    <v-spacer></v-spacer>
                                    <BaseButton icon_type="confirm" :btn_text="$t('treament')" :disabled="btnsTreament" @onclick="onClick('TREAMENT')" />
                                </div>
                                <DxDataGrid ref="grdControl" column-resizing-mode="widget" key-expr="PK" :allow-column-resizing="true" :column-auto-width="true" :data-source="ctlList" :height="limitHeightRight + 50" :show-borders="true" :show-column-lines="true" :show-row-lines="true" @row-updated="updateRowStatusControl" :onRowPrepared="onRowPreparedCtl" :columns="ctlHeader" @cellDblClick="cellControlDblClick">
                                    <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" />
                                    <DxPaging :page-size="ctlList.length" />
                                    <DxKeyboardNavigation :edit-on-key-press="true" />
                                    <DxSelection mode="single" v-if="true" />
                                </DxDataGrid>
                                <!-- <DataGridView ref="grdControl" :header="[  
                                      {  dataField: 'ITEM_ALIAS',  caption: this.$t('item_alias') , allowEditing: false }, 
                                      {  dataField: 'ITEM_CODE',   caption: this.$t('item_code') , allowEditing: true },
                                      {  dataField: 'ITEM_NAME',   caption: this.$t('item_name') , allowEditing: true  },
                                    ]" :max_height="limitHeightRight + 50" select_mode="MultipleHideBox" 
                                    sel_procedure="ac_sel_6060022_control" 
                                    :filter_paras="[this.DRCR_PK, this.ACC_DRCR_PK, this.DRCR_TYPE]" 
                                    upd_procedure="ac_upd_6060022_control" :update_paras="[ 
                                             'PK',
                                            'TAC_CARECVD_PK',
                                            'TAC_ABACCTITEM_PK',
                                            'ITEM_CODE',
                                            'ITEM_NAME',
                                            'TABLE_NM',
                                            'TABLE_PK'                
                                            ]" /> -->
                            </div>
                        </v-col>
                    </v-row>
                </v-card>
            </div>
        </v-col>
    </v-row>
    <v-row dense v-show="tabs == 2">
        <v-col cols="12" class="pa-1">
            <DataGridView ref="gridReceive" :header="[  
                                      {  dataField: 'TAC_HGTRH_PK',       caption: this.$t('seq') , allowEditing: false },
                                      {  dataField: 'VOUCHER_TYPE',       caption: this.$t('voucher_type') , allowEditing: false }, 
                                      {  dataField: 'VOUCHERNO',          caption: this.$t('voucherno') , allowEditing: false },
                                      {  dataField: 'TR_DATE',            caption: this.$t('tr_date') , allowEditing: false , dataType: 'date' },
                                      {  dataField: 'TOT_AMT',            caption: this.$t('tot_amt') , allowEditing: false , dataType: 'number'  },
                                      {  dataField: 'REMARK',             caption: this.$t('remark') , allowEditing: false  },
                                      {  dataField: 'REMARK2',            caption: this.$t('remark2') , allowEditing: false },  
                                      {  dataField: 'PARTNER_ID',         caption: this.$t('partner_id') , allowEditing: false  },
                                      {  dataField: 'PARTNER_NAME',       caption: this.$t('partner_name') , allowEditing: false },  

                                  ]" @cellClick="OnCellReceive" @cellDblClick="onRowDblClick" :max_height="limitHeight" select_mode="Multiple" sel_procedure="AC_SEL_6060022_REVIEW_RECEIVE" :filter_paras="[sel_Company, txt_Seq, dt_RecFr, dt_RecTo, txt_CusPk, txt_VoucherNo, this.sel_BizPlace]" />

        </v-col>
    </v-row>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <transaction-type-dialog ref="transTypeDialog" @returnTransactionTypeInfo="mappingTransType"></transaction-type-dialog>
    <confirm-dialog ref="confirmDialog2" @onConfirm="OnConfirm" />
    <confirm-dialog ref="confirmDialog" @onConfirm="OnUpdateRecCancel" />
    <pl-unit-dialog ref="plUnitDialog" @returnPlUnitInfo="handleReturnedPlUnit" />
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" :companyPK="sel_Company" :AcntType="true"/>
    <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccCode" />
    <account-dialog ref="accountDialog2" :multiSelectMode="multiSelectMode" @returnAccountInfo="mappingAccount" :sel_pro="'SYS_SEL_ACCOUNT_CODE_BY_INPUT'" :group_code="(txt_TransPk ==''||txt_TransPk ==null)?0:txt_TransPk" />
    <account-dialog ref="accountDialog1" :multiSelectMode="multiSelectMode" @returnAccountInfo="mappingAccountTab1" :sel_pro="'SYS_SEL_ACCOUNT_CODE_BY_INPUT'" :group_code="(txt_TransPk ==''||txt_TransPk ==null)?0:txt_TransPk" />
    <ar-dialog ref="arDialog" :companyPK="sel_Company" :customer="{ PK: txt_CusPk, NAME: txt_CusNm }" :bizPlace="sel_BizPlace" @callBackARData="returnAR" />
    <dynamic-dialog ref="refDynamicDialog" :companyPK="sel_Company" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :from_date="dynamicFromDate" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="callBackDynamicDialog"></dynamic-dialog>
    <cost-center-n-dialog ref="refPLCenter" :companyPK="sel_Company" :bizPlace="sel_BizPlace" @returnData="callBackPLCenter"></cost-center-n-dialog>
    <ctrl-apply-invoice-dialog ref="ctrlapplyinvoice" @returnApplyInvoiceInfo="returnApplyInvoiceInfo" :company="sel_Company" :accountItem="accountItem" :partnerItem="PartnerItem" :date="dt_dttrs" :ccy="getCcy"></ctrl-apply-invoice-dialog>
    <!-- <bank-dialog ref="bankDialog" @returnBankInfo="mappingBank"></bank-dialog> -->
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import ArDialog from "@/components/dialog/ArDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import PlUnitDialog from "@/components/dialog/PlUnitDialog";
import PartnerDialog from "@/components/dialog/PartnerDialog";
import AccountDialog from '@/components/dialog/AccountDialog';
import BankDialog from "@/components/dialog/BankDialog";
import transactionTypeDialog from "@/components/dialog/TransactionTypeDialog";
import AccountSlipDialog from "@/components/dialog/AccountSlipDialog";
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
        ArDialog,
        BankDialog,
        DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
        CostCenterNDialog: () => import("@/components/dialog/CostCenterNDialog"),
        CtrlApplyInvoiceDialog: () => import("@/components/dialog/CtrlApplyInvoiceDialog"),
        transactionTypeDialog,
        AccountSlipDialog
    },
    /*############### data ##########################*/
    data: () => ({

        rd_GroupTabs: "0",
        btnSearch: false,
        btnGetAr: false,
        btnPrint: true,
        btnReceive: true,
        btnCancel: true,
        btnUpdate: false,
        btnsTreament: false,

        cbo_Company: [],
        sel_Company: 0,

        cbo_BizPlace: [],
        sel_BizPlace: "",

        cbo_VoucherType: [],
        sel_VoucherType: "",
        txt_VoucherAuto: "",
        txt_VoucherNo: "",
        txt_Seq: "",
        dt_dttrs: "",

        dt_RecTo: "",
        dt_RecFr: "",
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

        cbo_Bank_grid: [],
        cbo_Bank: [],
        sel_Bank: "",
        cbo_Ccy: [],
        sel_Ccy: "",
        txt_Description: "",
        txt_LDescription: "",

        txt_AccNm: "",
        txt_AccCd: "",
        txt_AccPk: "",
        tabs: 0,
        txt_RecRate: "",

        txt_BookCcy: "",
        txt_Ccy: "",
        chk_auto: "N",
        txt_BookRate: "",
        cbo_Method: [],
        cbo_MethodGrid: [],
        sel_Method: "",

        txt_Action: "",
        MST_PK: "",
        TAC_CARECVTR_PK: "",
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
        txt_TAC_CARECV_PK: "",
        txt_recve_AccPk: "",
        txt_str: "",
        txt_index: 0,
        ctlList: [],
        selectedRowDetail: {},
        selectedRow: null,
        partnerDialogType: "",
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
        precision: 2,
        txt_Tac_Hgtrh_Pk: 0,
        dt_trdate_t2: "",
        cbo_tax_rate: [],
        _getAutoYn: "N",
        seqArray: [],
        currentSeq: 0,

        btnProcess: "skip_prev",
        btnDebit: "skip_prev",
        btnCredit: "skip_prev",
        showDebit: true,
        showCredit: true,
        showProcess: true,
        exchangeRateList: [],
        btnReportIco: "excel",
        btnReportNM: "excel",
        txt_total_trans : 0,
    }),
    /*############### created #######################*/
    created() {
        this.getCompanyList();
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return Math.floor(this.formContainerHeight * 0.6);
        },
        limitHeightRight() {
            return this.limitHeight * 0.6 + 20;
        },
        limitHeightProcess() {
            return this.limitHeight / 3 - 20;
        },
        limitHeightRightHiden() {
            return (this.showCredit == false || this.showDebit == false) ? (this.showProcess == false ? (this.limitHeight * 0.6 + 20) + (this.limitHeight / 3 - 30) / 2 : (this.limitHeight * 0.6 + 20)) : this.showProcess == false ? (this.limitHeight / 3 - 30) / 2 + ((this.limitHeight * 0.6)) / 2 : ((this.limitHeight * 0.6 + 20)) / 2;
        },
        txt_date() {
            return this._formatDateToSave(new Date());
        },
        dtlGridCols() {
            return 12; // - this.ctlCols;
        },
        smallCol() {
            return 4
        },
        bigCol() {
            if (this.showCtl) {
                return 12 - this.smallCol
            }
            return 12
        },
        ctlHeader() {
            const head1 = [{
                    dataField: "ITEM_ALIAS",
                    caption: this.$t("item_alias")
                },
                {
                    dataField: "ITEM_CODE",
                    caption: this.$t("item_code")
                },
                {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name")
                }
            ];
            return head1;
        },
        radioGroups() {
            return [{
                    value: "0",
                    text: this.$t('method')
                },
                {
                    value: "1",
                    text: this.$t('process')
                },
                {
                    value: "2",
                    text: this.$t('receive')
                }
            ]
        },   
    },
    /*############### watch ######################*/
    watch: {
        sel_Method(val) {
            for (var i = 0; i < this.cbo_Method.length; i++) {
                if (this.cbo_Method[i].CODE === this.sel_Method) {
                    this.txt_recve_AccPk = this.cbo_Method[i].NUM1;
                    if (this.cbo_Method[i].VAL1 == null || this.cbo_Method[i].VAL1 == '' || this.cbo_Method[i].VAL1 == 'null') {
                        this.sel_Ccy = "VND";
                    } else {
                        this.sel_Ccy = this.cbo_Method[i].VAL1;
                    }
                }
            }
            if (val) {
                if (this.dt_dttrs != "") {
                    //  this.getCommonCode("CHANGE_METHOD");
                }
                // this.getCommonCode("CHANGE_METHOD");
                this.OnChangeUpdate("RECV_TYPE")
                this.getCommonCode("BANK");
            }
        },
        dt_dttrs(val) {
            if (val) {
                if (this.sel_Method != "") {
                    this.getCommonCode("REC_RATE");
                    //  this.getCommonCode("CHANGE_METHOD");
                    //this.getCommonCode("BOOK_CCY");
                }
            }
        },
        sel_Ccy(val) {
            if (val) {
                if (this.dt_dttrs != "") {
                    this.getCommonCode("REC_RATE");
                    // this.getCommonCode("BOOK_CCY");
                }
                this.OnChangeUpdate("RECV_CCY")
            }
        },
        rd_GroupTabs(val) {
            this.tabs = Number(val)
        },
        sel_Company(val) {
            if (val) {
                this.getCommonCode("TYPE");
                this.getCommonCode("TRANS");
                this.getCommonCode("CCY");
                this.getCommonCode("BANK");
                this.getCommonCode("VOUCHER");
                this.getCommonCode("VOUCHER_AUTO");
                this.getCommonCode("REPORT");
                this.getCommonCode("BOOK_CCY");
                this.getCommonCode("METHOD");
                this.getCommonCode("BIZ_PLACE");
                this.getCommonCode("TAX_RATE");
                this.getCommonCode("BANK_GRID");
            }
        },
        sel_BizPlace(val) {
            this.getCommonCode("BANK");
        },
        tabs(val) {
            this.onClick("SEARCH");
            this.rd_GroupTabs = `${val}`;
            if (this.tabs == 0) {
                this.btnReceive = true;
                this.btnCancel = true;
                this.btnUpdate = false;
                this.btnGetAr = false;
            } else if (this.tabs == 1) {
                this.btnReceive = false;
                this.btnCancel = false;
                this.btnUpdate = true;
                this.btnGetAr = true;
            } else if (this.tabs == 2) {
                this.btnReceive = true;
                this.btnCancel = false;
                this.btnUpdate = true;
                this.btnGetAr = true;
            }
        },
        txt_RecRate(val) {
            if (val) {

                this.OnChangeUpdate("RECV_RATE")
            }
        },
        sel_Bank(val) {
            if (val) {
                this.OnChangeUpdate("TAC_BFDEPOMT_PK")
            }
        }, 
        sel_Report(val) {
            if (val) {
                const reportInfo = this.cbo_Report.find(x => x.CODE == this.sel_Report);
                let reportType = (reportInfo.VAL8 == '' || reportInfo.VAL8 == 'null' || reportInfo.VAL8 == null ? '.xlsx' : reportInfo.VAL8); // report type
                this.btnReportIco = reportType == '.pdf' ? 'pdf' : 'excel';
                this.btnReportNM = reportType == '.pdf' ? this.$t('pdf') : this.$t('excel');
            }
        },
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
                    break;
                case "TRANS":
                    this.Param = 'Y0021';
                    dso = {
                        type: "list",
                        selpro: "AC_SEL_TRANACTION_TYPE_", //AC_SEL_6015050_ABTRTYPE
                        para: [this.sel_Company, 'Y', this.Param, ""]
                    };
                    break;
                case "CCY":
                    this.Param = 'ACAB0110';
                    break;
                case "BANK":
                    this.Param = '';
                    dso = {
                        type: "list",
                        selpro: "AC_SEL_BANK_LIST_RCV",
                        para: [this.sel_Company, this.sel_BizPlace, this.txt_recve_AccPk]
                    };
                    this.cbo_Bank = await this._dsoCall(dso, 'select', false)
                    this.sel_Bank = '';
                    this.cbo_Bank.forEach((e) => {
                            this.sel_Bank = e.PK;
                    });
                    break;
                case "BANK_GRID":
                    this.Param = '';
                    dso = {
                        type: "list",
                        selpro: "AC_SEL_BANK_LIST",
                        para: [this.Param]
                    };
                    this.cbo_Bank_grid = await this._dsoCall(dso, 'select', false)
                    break;
                case "VOUCHER":
                    this.Param = 'ACBG0130';
                    break;
                case "REPORT":
                    this.Param = 'GFQC0016';
                    var copy_report = await this._getCommonCode("GFQC0016", '');
                        copy_report = copy_report.filter(x => x.DESCRIPTION == "RB" || x.DESCRIPTION == "ALL")
                        this.cbo_Report = copy_report.sort(function (a, b) {
                            return a.ORD - b.ORD;
                        });
                        if (this.cbo_Report.length > 0) {
                            this.cbo_Report.forEach((e) => {
                                if (e.DEF_YN == "Y") {
                                    this.sel_Report = e.CODE;
                                }
                            });
                        }
                    break;
                case "BOOK_CCY":
                    this.Param = "ACBG0040";
                    break;
                case "VOUCHER_AUTO":
                    this.Param = "EACAB004";
                    break;
                case "METHOD":
                    this.Param = 'ACCR0040';
                    break;
                case "CHANGE_METHOD":
                    this.Param = ''; //AC_PRO_GETRATE_BYMETHOD
                    dso = {
                        type: "list",
                        selpro: "AC_PRO_GETRATE",
                        para: [this.sel_Company, this.dt_dttrs, this.sel_Method]
                    };
                    break;
                case "REC_RATE":
                    // this.txt_RecRate = await this.OnGetRate(this.sel_Ccy, this.dt_dttrs);
                    this.exchangeRateList = await this._getExChangRateList(this.sel_Company, this.dt_dttrs);
                    setTimeout(() => {
                        // this.txt_RecRate = this.getExchangeRate(this.sel_Ccy,'TTS_RATE') 
                        this.txt_RecRate = this.getExchangeRate(this.sel_Ccy, 'TTB_RATE')
                    }, 1000);

                    break;

                case "BIZ_PLACE":
                    dso = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE_V2',
                        para: [this.sel_Company, this.user.PK]
                    };
                    break;
                case "TAX_RATE":
                    this.Param = 'ACCR0110';
                    this.cbo_tax_rate = await this._getCommonCode( this.Param, "");
                    break;

            }
            // const result =  await this._getCommonCode(this.Param, this.sel_Company);  
            const result = (obj == 'TRANS' || obj == 'CHANGE_METHOD' || obj == 'BIZ_PLACE') ? await this._dsoCall(dso, "select", false) :
                (obj == 'REC_RATE' || obj == 'BANK_GRID') ? [] : (obj == 'VOUCHER') ? await this._callProcedure("ac_sel_voucher_type", [this.sel_Company, "ACBG0130", "BC,PT"]) :
                await this._getCommonCode(this.Param, this.sel_Company);
            if (result.length > 0) {
                switch (obj) {
                    case "TYPE":
                        this.cbo_Type = result;
                        this.sel_Type = 'AL';
                        break;
                    case "TRANS":
                        this.txt_TransPk = result[0].PK;
                        this.txt_TransCd = result[0].TR_TYPE;
                        this.txt_TransNm = result[0].TR_TYPE + " - " + result[0].TR_TPNM; //TR_NM
                        this.txt_Description = result[0].DESCRIPT;
                        this.txt_LDescription = result[0].DESCRIPTLOCAL;
                        break;
                    case "CCY":
                        this.cbo_Ccy = result;
                        break;
                        // case "BANK":
                        //    this.cbo_Bank = result;
                        //    break;
                    case "VOUCHER":
                        this.cbo_VoucherType = result;
                        // this.sel_VoucherType = 'BR';
                        break;
                    // case "REPORT":
                    //     var copy_report = [...result];
                    //     copy_report = copy_report.filter(x => x.DESCRIPTION == "RB")
                    //     this.cbo_Report = copy_report.sort(function (a, b) {
                    //         return a.ORD - b.ORD;
                    //     });
                    //     if (this.cbo_Report.length > 0) {
                    //         this.sel_Report = this.cbo_Report[0].CODE;
                    //     }
                    //     break;
                    case "BOOK_CCY":
                        for (var i = 0; i < result.length; i++) {
                            if (result[i].DEF_YN == 'Y') {
                                this.txt_BookCcy = result[i].CODE;
                                this.precision = result[i].VAL3;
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
                    case "METHOD":
                        this.cbo_Method = result;
                        this.cbo_MethodGrid = this.cbo_Method;
                        var get_sel_Method = "";
                        for (var i = 0; i < result.length; i++) {
                            if (result[i].DEF_YN == 'Y' && result[i].SYS_YN == 'Y') {
                                get_sel_Method = result[i].CODE;
                                this.sel_Method = result[i].CODE;
                            }
                        }
                        if (get_sel_Method == "") {
                            this.sel_Method = "04";
                        }

                        break;
                    case "CHANGE_METHOD":
                        for (var i = 0; i < result.length; i++) {

                            this.txt_Ccy = result[i].CCY;
                            this.txt_RecRate = result[i].RATE;
                            this.txt_recve_AccPk = result[i].RECV_ACC_PK;
                        }
                        // this.sel_Ccy = this.txt_Ccy;
                        //  this.txt_RecRate = await this.OnGetRate(this.txt_Ccy, this.dt_dttrs);
                        break;
                    case "BIZ_PLACE":
                        this.cbo_BizPlace = result;
                        break;
                    // case "TAX_RATE":
                    //     this.cbo_tax_rate = result;
                    //     break;

                }
            }
        },
        getExchangeRate(p_ccy, type = 'TTB_RATE') {
            for (let i = 0; i < this.exchangeRateList.length; i++) {
                if (this.exchangeRateList[i].CCY == p_ccy) {
                    if (type == 'TTB_RATE') {
                        return this.exchangeRateList[i].TTB_RATE;
                    }
                    if (type == 'TTS_RATE') {
                        return this.exchangeRateList[i].TTS_RATE;
                    }
                }
            }
        },
        onCellClick(item) {
            //console.log(item);
            this.MST_PK = item.data.TAC_CARECVH_PK;
            this.dt_trdate_t2 = item.data.TR_DATE;
            this.$refs.gridDebit.loadData();
            this.$refs.gridCredit.loadData();
        },
        OnCellReceive(item) {
            //console.log(item);
            this.txt_Tac_Hgtrh_Pk = item.data.TAC_HGTRH_PK;
        },
        onClick(obj) {
            this.txt_Action = obj;
            switch (obj) {
                case "SEARCH":
                    if (this.tabs == 0) {
                        //console.log('this.txt_TAC_CARECV_PK', this.txt_TAC_CARECV_PK)
                        this.$refs.gridMethod.loadData();

                        setTimeout(() => {

                        }, 10000);
                        //console.log('this.txt_TAC_CARECV_PK 2', this.txt_TAC_CARECV_PK)
                    }
                    if (this.tabs == 1) {
                        this.$refs.gridProcess.loadData();
                        setTimeout(() => {

                        }, 100);
                    }
                    if (this.tabs == 2) {
                        this.$refs.gridReceive.loadData();
                        setTimeout(() => {

                        }, 100);
                    }
                    break;
                case "GETAR":
                    if (!this.txt_CusPk) {
                        this.showNotification("warning", this.$t("please_select_a_partner"), "", 2000);
                        this.$refs.partnerDialog.dialogIsShow = true
                    } else {
                        this.$refs.arDialog.dialogIsShow = true;
                    }
                    break;
                case 'RECEIVE':
                    this.$refs.confirmDialog.showConfirm('Are_you_sure_you_want_to_receive?');
                    break;
                case "CANCEL":
                    this.$refs.confirmDialog.showConfirm('Are_you_sure_you_want_to_cancel?');
                    break;
                case "UPDATE":
                    if (this.onCheck()) {
                        this.$refs.confirmDialog.showConfirm('Are_you_sure_you_want_to_update_method?');
                    }
                    break;
                case "NEW_DEBIT":
                    this.multiSelectMode = true;
                    this.selectedGrid = "D";
                    this.showCtl = false;
                    this.openAccountDialog();
                    break;
                case "UPDATE_DEBIT":
                    this.OnConfirm()
                    // this.$refs.confirmDialog2.showConfirm(this.$t("are_you_sure_you_want_to_save"));
                    break;
                case "DELETE_DEBIT":
                    this.$refs.confirmDialog2.showConfirm(this.$t("are_you_sure_you_want_to_delete"), "warning");
                    break;
                case "NEW_CREDIT":
                    this.multiSelectMode = true;
                    this.selectedGrid = "C";
                    this.showCtl = false;
                    this.openAccountDialog();
                    break;
                case "UPDATE_CREDIT":
                    this.OnConfirm()
                    // this.$refs.confirmDialog2.showConfirm(this.$t("are_you_sure_you_want_to_save"));
                    break;
                case "DELETE_CREDIT":
                    this.$refs.confirmDialog2.showConfirm(this.$t("are_you_sure_you_want_to_delete."), "warning");
                    break;
                case "TREAMENT":
                    this.onSaveCtl()
                    // this.$refs.confirmDialog2.showConfirm(this.$t("are_you_sure_you_want_to_save"));
                    break
                case "PRINT":
                    this.OnPrint();
                    break;

            }
        },
        openAccountDialog() {
            this.$refs.accountDialog2.dialogIsShow = true;
        },
        handleReturnedPlUnit(data) {
            this.txt_PLPk = data.PK
            this.txt_PLNm = `${data.PL_CD} - ${data.PL_NM}`;
            this.txt_PLCd = `${data.PL_CD}`;
        },
        handleReturnedPartner(data) {
            if (this.partnerDialogType != "control") {
                this.txt_CusPk = `${data.PK}`;
                this.txt_CusNm = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`;
                this.txt_CusCd = `${data.PARTNER_ID}`;
            } else if (this.partnerDialogType == "control") {
                if (this.selectedRow.data.TAC_ABACCTITEM_PK == "-1") {
                    const idx = this.ctlList.findIndex(
                        x => x.PK === this.selectedRow.data.PK
                    );

                    if (idx > -1) {
                        this.ctlList[idx].ITEM_CODE = `${data.PARTNER_ID}`;
                        this.ctlList[idx].ITEM_NAME = `${data.PARTNER_NAME}`;
                        this.ctlList[idx].TABLE_NM = "TCO_BUSPARTNER";
                        this.ctlList[idx].TABLE_PK = `${data.PK}`;
                        if (this.ctlList[idx]._rowstatus !== "i") {
                            this.ctlList[idx]._rowstatus = "u";
                        }
                    }
                }
            }

        },
        handleReturnedAccCode(data) {
            this.txt_AccPk = data.PK;
            this.txt_AccNm = `${data.AC_CD} - ${data.AC_NM}`;
            this.txt_AccCd = `${data.AC_CD}`;
        },
        afterSave(data) {
            if (data) {

                // console.log("after update 0");

                this.txt_Action = "UPDATE_AFTER";

                var rowData = this.$refs.gridMethod.getDataSource();
                /* for (var i = 0; i < rowData.length ; i++) {
                        if (rowData[i].CONFIRM_YN == 'Y') {
                            this.txt_str = this.txt_str + rowData[i].TAC_CARECV_PK+",";
                            this.txt_index = this.txt_index + 1;

                        }

                    }*/
                this.OnUpdateRecCancel(rowData);
            }
        },
        async OnUpdateRecCancel() {
            var p_store = "";
            var P_TAC_CARECV_PK = "";
            var P_TAC_CARECVH_PK = "";
            var P_RECV_DATE = "";
            var rowData = this.$refs.gridMethod.getSelectRowsData();
            var p_index = 0;
            var p_param = [];
            var i;
            //console.log("this.txt_Action: " + this.txt_Action);
            switch (this.txt_Action) {
                case 'RECEIVE':
                    // debugger
                    p_index = 0;
                    rowData = this.$refs.gridProcess.getSelectRowsData();
                    for (i = 0; i < rowData.length; i++) {
                        P_TAC_CARECVH_PK = rowData[i].TAC_CARECVH_PK + "," + P_TAC_CARECVH_PK;
                        p_index = p_index + 1;
                    }
                    if (p_index == 0) {
                        this.$refs.alertDialog.showAlert("warning", "warning", "please_choose_one_row_to_receive");
                        return;
                    }
                    p_store = "AC_PRO_6060022_CONFM_RECEIVE";
                    p_param = [P_TAC_CARECVH_PK, this.sel_Company, p_index];

                    break;
                case "CANCEL":
                    if (this.tabs == 2) {
                        rowData = this.$refs.gridReceive.getSelectRowsData();
                    }
                    if (this.tabs == 1) {
                        rowData = this.$refs.gridProcess.getSelectRowsData();
                    }
                    for (i = 0; i < rowData.length; i++) {
                        P_TAC_CARECVH_PK = rowData[i].TAC_CARECVH_PK + "," + P_TAC_CARECVH_PK;
                        p_index = p_index + 1;
                    }

                    p_store = "AC_PRO_6060022_CANCEL_RECEIVE";
                    p_param = [P_TAC_CARECVH_PK, this.sel_Company, p_index, this.user.PK];
                    break;
                case "UPDATE":
                    //this.OnCalculateMethod()
                    //console.log("insert");
                    rowData = this.$refs.gridMethod.getSelectRowsData();
                    for (i = 0; i < rowData.length; i++) {
                        rowData[i]._rowstatus = 'I';
                    }

                    this.$refs.gridMethod.saveData();
                    break;
                case "UPDATE_AFTER":
                    //this.OnCalculateMethod()
                    /*  var   rowData = this.$refs.gridMethod.getDataSource;
                      for (var i = 0; i < rowData.length ; i++) {
                             if (rowData[i].CONFIRM_YN == 'Y') {
                                 this.txt_str = this.txt_str + rowData[i].TAC_CARECV_PK+",";
                                 this.txt_index = this.txt_index + 1;

                             }
                             console.log("rowData[i].CONFIRM_YN :");
                             console.log(rowData[i]);
                         }*/
                    //console.log("after update");
                    break;

            }

            const dso = {
                type: "process",
                updpro: p_store,
                para: p_param
            };
            const result = (this.txt_Action == 'UPDATE' || this.txt_Action == 'UPDATE_AFTER') ? [] : await this._dsoCall(dso, "process", false);
            if (result && this.txt_Action != 'UPDATE') {

                this.showNotification("success", this.$t("success"), "", 1000);

                switch (this.txt_Action) {
                    case 'RECEIVE':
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
                    case "UPDATE_AFTER":
                        const dso_AR = {
                            type: "process",
                            updpro: 'AC_PRO_6060022_AR_COLLECTION',
                            para: [this.txt_str, this.txt_index,
                                this.txt_TransPk, this.sel_Company,
                                this.sel_VoucherType, '', this.user.PK,
                                this.txt_CusPk, this.sel_BizPlace,
                                this.txt_Description, this.txt_LDescription,
                                this.dt_dttrs, this.txt_BookRate,
                                this.chk_auto, this.txt_VoucherAuto,
                                this.txt_VoucherNo, this.sel_Method
                            ]
                            /*(
                                P_HGTRH_PK VARCHAR2
                            , P_INDEX NUMBER
                            , P_TAC_ABTRTYPE_PK VARCHAR2
                            , P_COMPANY_PK VARCHAR2
                            , P_VOUCHER_TYPE VARCHAR2
                            , P_TCO_DEPT_PK VARCHAR2
                            , P_TCO_BSUSER_PK VARCHAR2
                            , P_REMARK VARCHAR2
                            , P_REMARK2 VARCHAR2
                            , P_TR_DATE VARCHAR2
                            , P_BKRATE VARCHAR2
                            , P_VOUCHER_AUTO VARCHAR2
                            , P_TR_SEQ VARCHAR2
                            , P_VOUCHER_NO VARCHAR2
                            , P_PAY_METHOD VARCHAR2
                            , P_LANG VARCHAR2
                            , P_CRT_BY VARCHAR2
                            , P_RTN_CUR OUT SYS_REFCURSOR)*/
                        };
                        const result_AR = await this._dsoCall(dso_AR, "process", false);

                        this.tabs = 1;
                        break;
                }
            }
        },
        async onChangeMethod(date, method) {
            const dso = {
                type: "list",
                selpro: "AC_PRO_GETRATE_BYMETHOD",
                para: [this.sel_Company, date, method]
            };

            return await this._dsoCall(dso, "select", false);
        },
        RowEdit(newData, value, currentRowData, ColsNm) {
            // debugger
            //newData._rowstatus = 'I'; 
            //console.log(newData);
            //console.log(value);
            //console.log(currentRowData);
            if (ColsNm != 'BANK_FEE_AMT' && ColsNm != 'BANK_FEE_FAMT' && ColsNm != 'BANK_TAX_RATE' && ColsNm != 'BANK_TR_RATE' && ColsNm != 'BANK_TR_CCY' &&
                ColsNm != 'OTHER_FEE_AMT' && ColsNm != 'OTHER_FEE_FAMT') {

                newData.TAC_BFDEPOMT_PK = this.sel_Bank;
                var _RECV_DATE = currentRowData.RECV_DATE,
                    _RECV_CCY = currentRowData.RECV_CCY,
                    _PK = currentRowData.PK;
                if (ColsNm == "RECV_TYPE") {
                    _RECV_DATE = currentRowData.RECV_DATE;
                    if (currentRowData.RECV_DATE == 'null' || currentRowData.RECV_DATE == '' || currentRowData.RECV_DATE == null) {
                        newData.RECV_DATE = this._formatDateToSave(this.dt_dttrs);
                        _RECV_DATE = this._formatDateToSave(this.dt_dttrs);
                        newData.BK_RATE = this.txt_BookRate;
                    }

                    newData.RECV_TYPE = value;
                    newData.RECV_CCY = this.cbo_MethodGrid.find(x => x.CODE == value.toString()).VAL1;
                    _RECV_CCY = newData.RECV_CCY;
                    //console.log('RECV_TYPE', value)
                    //console.log('_RECV_CCY',_RECV_CCY)
                    //console.log(this.cbo_MethodGrid)
                    //console.log(this.cbo_MethodGrid.find(x => x.CODE   ==  value.toString()))
                }

                if (ColsNm == "RECV_DATE") {

                    newData.RECV_DATE = this._formatDateToSave(value);
                    _RECV_DATE = value;
                }

                if (ColsNm == "RECV_CCY") {
                    newData.RECV_CCY = value;
                    // console.log('vng-154-dvg^_^: > file: 6060022.vue > line 1217 > RowEdit > value', value);

                    _RECV_DATE = currentRowData.RECV_DATE;
                    if (currentRowData.RECV_DATE == 'null' || currentRowData.RECV_DATE == '' || currentRowData.RECV_DATE == null) {
                        newData.RECV_DATE = this._formatDateToSave(this.dt_dttrs);
                        _RECV_DATE = this._formatDateToSave(this.dt_dttrs);
                        newData.BK_RATE = this.txt_BookRate;
                    }
                    if (value == this.txt_Ccy) {
                        newData.RECV_RATE = this.txt_RecRate;
                    }
                    _RECV_CCY = newData.RECV_CCY;

                }
                if (ColsNm == "BK_RATE") {
                    _RECV_DATE = currentRowData.RECV_DATE;
                    _RECV_CCY = currentRowData.RECV_CCY;
                    newData.BK_RATE = value;
                }
                setTimeout(() => {
                    this.SetdataGridMethod(_RECV_DATE, _RECV_CCY, _PK);
                }, 1500);
            }
            if (ColsNm == "BANK_TR_CCY") {
                newData.BANK_TR_CCY = value;
                if (value == this.txt_Ccy) {
                    // newData.BANK_TR_RATE = this.getExchangeRate(this.sel_Ccy, 'TTB_RATE');
                    newData.BANK_TR_RATE = this.getExchangeRate(this.sel_Ccy, 'TTS_RATE');
                }
                setTimeout(() => {
                    this.SetdataGridMethodBank(currentRowData.RECV_DATE, value, currentRowData.PK);
                }, 1500);

            }
            if (ColsNm == "BANK_TR_RATE") {
                newData.BANK_TR_RATE = value;
                setTimeout(() => {
                    this.OnCalculateMethodBank();
                }, 1000);

            }
            if (ColsNm == 'BANK_FEE_AMT') {
                newData.BANK_FEE_AMT = value;
                var _BANK_FEE_FAMT = Math.round((newData.BANK_FEE_AMT * currentRowData.BANK_TR_RATE) / currentRowData.BK_RATE, 2);
                newData.BANK_FEE_FAMT = _BANK_FEE_FAMT;
                newData.BANK_FEE_VAT_AMT = (newData.BANK_FEE_AMT * currentRowData.BANK_TAX_RATE) / 100;
                newData.BANK_FEE_VAT_FAMT = (newData.BANK_FEE_FAMT * currentRowData.BANK_TAX_RATE) / 100;
            }
            if (ColsNm == 'BANK_FEE_FAMT') {
                newData.BANK_FEE_FAMT = value;
                newData.BANK_FEE_VAT_FAMT = (value * currentRowData.BANK_TAX_RATE) / 100;
               // this.OnSumNETREVCAMT();
            }
            if (ColsNm == 'OTHER_FEE_AMT') {
                newData.OTHER_FEE_AMT = value;
                var _OTHER_FEE_FAMT = Math.round((newData.OTHER_FEE_AMT * currentRowData.BANK_TR_RATE) / currentRowData.BK_RATE, 2);
                newData.OTHER_FEE_FAMT = _OTHER_FEE_FAMT;
            }
            if (ColsNm == 'OTHER_FEE_FAMT') {
                newData.OTHER_FEE_FAMT = value;
            }
            if (ColsNm == 'BANK_TAX_RATE') {
                newData.BANK_TAX_RATE = value;
                newData.BANK_FEE_VAT_AMT = (currentRowData.BANK_FEE_AMT * newData.BANK_TAX_RATE) / 100;
                newData.BANK_FEE_VAT_FAMT = (currentRowData.BANK_FEE_FAMT * newData.BANK_TAX_RATE) / 100;
            }
            setTimeout(() => {
                this.OnSumNETREVCAMT();
            }, 1000);
        },
        async SetdataGridMethod(_RECV_DATE, _RECV_CCY, _PK) {
            await this.OnGetRate(_RECV_CCY, _RECV_DATE).then(data => {
                this.$refs.gridMethod.setCellValue('RECV_RATE', data, _PK);
                this.OnCalculateMethod();
            });

        },
        async SetdataGridMethodBank(_RECV_DATE, _RECV_CCY, _PK) {
            await this.OnGetRate(_RECV_CCY, _RECV_DATE).then(data => {
                this.$refs.gridMethod.setCellValue('BANK_TR_RATE', data, _PK);
                this.OnCalculateMethodBank();
            });
        },
        OnCalculateMethodBank() {
            var rowData = this.$refs.gridMethod.getDataSource(); //this.$refs.gridMethod.getSelectRowsData();
            //debugger
            for (var i = 0; i < rowData.length; i++) {

                rowData[i]._rowstatus = '';

                var _BANK_FEE_FAMT = Math.round((rowData[i].BANK_FEE_AMT * rowData[i].BANK_TR_RATE) / rowData[i].BK_RATE, 2);
                rowData[i].BANK_FEE_FAMT = _BANK_FEE_FAMT;
                rowData[i].BANK_FEE_VAT_AMT = (rowData[i].BANK_FEE_AMT * rowData[i].BANK_TAX_RATE) / 100;
                rowData[i].BANK_FEE_VAT_FAMT = (rowData[i].BANK_FEE_FAMT * rowData[i].BANK_TAX_RATE) / 100;
                var _OTHER_FEE_FAMT = Math.round((rowData[i].OTHER_FEE_AMT * rowData[i].BANK_TR_RATE) / rowData[i].BK_RATE, 2);
                rowData[i].OTHER_FEE_FAMT = _OTHER_FEE_FAMT;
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
        async RowEditDrCr(newData, value, currentRowData, DrCrType, ColsNm) {
            //newData._rowstatus = 'I'; 
            //console.log(newData);
            //console.log(value);
            //console.log(currentRowData);  

            if (ColsNm == "CCY") {
                newData.CCY = value;
                await this.OnGetRate(value, this.dt_trdate_t2).then(data => {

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
                        // console.log(currentRowData.BK_RATE)
                    }

                    // newData.TR_RATE = data; 
                    // newData.BOOK_AMT = Math.round((currentRowData.TR_AMT * data) / currentRowData.BK_RATE, 2 );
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
        OnChangeUpdate(cols) {
            //console.log(cols)
            var rowData = this.$refs.gridMethod.getDataSource(); //this.$refs.gridMethod.getSelectRowsData();
            for (var i = 0; i < rowData.length; i++) {
                //  debugger
                if (cols == 'RECV_TYPE' || cols == 'onChangGridMethod') {
                    rowData[i].RECV_TYPE = this.sel_Method;
                    rowData[i].RECV_CCY = this.sel_Ccy;
                }
                if (cols == 'RECV_CCY' || cols == 'onChangGridMethod') {
                    rowData[i].RECV_CCY = this.sel_Ccy;
                }
                if (cols == 'RECV_RATE' || cols == 'onChangGridMethod') {
                    rowData[i].RECV_RATE = this.txt_RecRate;
                }
                if (cols == 'TAC_BFDEPOMT_PK' || cols == 'onChangGridMethod') {
                    rowData[i].TAC_BFDEPOMT_PK = this.sel_Bank;
                }
                if (cols == 'BANK_TR_RATE' || cols == 'onChangGridMethod') {
                    if (rowData[i].BANK_TR_RATE == '' || rowData[i].BANK_TR_RATE == null || rowData[i].BANK_TR_RATE == 'null') {
                        rowData[i].BANK_TR_RATE = this.getExchangeRate(rowData[i].BANK_TR_CCY, 'TTS_RATE');
                        // rowData[i].BANK_TR_RATE = this.getExchangeRate(rowData[i].BANK_TR_CCY, 'TTB_RATE');
                    }
                }
                if (cols == 'BANK_TR_CCY' || cols == 'onChangGridMethod') {
                    if (rowData[i].BANK_TR_CCY == '' || rowData[i].BANK_TR_CCY == null || rowData[i].BANK_TR_CCY == 'null') {
                        rowData[i].BANK_TR_CCY = this.sel_Ccy;
                    }
                }
                //rowData[i].BK_RATE = this.txt_BookRate;

                //rowData[i].RECV_DATE = this.dt_dttrs
            }
            if (cols != 'TAC_BFDEPOMT_PK' || cols == 'onChangGridMethod') {
                this.OnCalculateMethod()
                this.OnCalculateMethodBank()
            }
        },
        onChangGridMethod(e) {
            this.txt_str = "";
            this.txt_index = 0;
            if (e.length > 0) {
                for (var i = 0; i < e.length; i++) {
                    if (e[i].CONFIRM_YN == 'Y') {
                        this.txt_str = this.txt_str + e[i].TAC_CARECV_PK + ",";
                        this.txt_index = this.txt_index + 1;
                    }
                }
            }
            //console.log('onChangGridMethod', e.length);
            this.OnChangeUpdate('onChangGridMethod');

        },
        async OnCalculateMethod() {
            var rowData = this.$refs.gridMethod.getDataSource(); //this.$refs.gridMethod.getSelectRowsData();
            //debugger
            for (var i = 0; i < rowData.length; i++) {
                rowData[i]._rowstatus = '';
                //   if (rowData[i].RECV_RATE == '' || rowData[i].RECV_RATE == null)
                //        rowData[i].RECV_RATE = this.txt_RecRate;
                //   if (rowData[i].RECV_CCY == '' || rowData[i].RECV_CCY == null)
                //      rowData[i].RECV_CCY = this.sel_Ccy;
                //    if (rowData[i].RECV_TYPE == '' || rowData[i].RECV_TYPE == null)
                //       rowData[i].RECV_TYPE = this.sel_Method;
                //   if (rowData[i].TAC_BFDEPOMT_PK == '' || rowData[i].TAC_BFDEPOMT_PK == null)
                //      rowData[i].TAC_BFDEPOMT_PK = this.sel_Bank;
                //    if (rowData[i].BK_RATE == '' || rowData[i].BK_RATE == null)
                //      rowData[i].BK_RATE = this.txt_BookRate;
                //    if (rowData[i].RECV_DATE == '' || rowData[i].RECV_DATE == null)
                //      rowData[i].RECV_DATE = this.dt_dttrs;

                var l_tr_ccy = rowData[i].TR_CCY;
                var l_recv_ccy = rowData[i].RECV_CCY;
                var l_ex_rate_by_tr_ccy = 0;
                if (l_tr_ccy != l_recv_ccy && l_recv_ccy == "VND") {
                    await this.OnGetRate(l_tr_ccy, rowData[i].RECV_DATE).then(data => {
                        l_ex_rate_by_tr_ccy = data
                    });
                }

                if (l_recv_ccy != "VND") {
                    // console.log('vng-154-dvg^_^: > file: 6060022.vue > line 1395 > OnCalculateMethod > l_recv_ccy', l_recv_ccy);
                    rowData[i].RECV_FAMT = rowData[i].TR_FAMT;
                }
                var l_tr_amt = rowData[i].TR_FAMT;
                var l_recv_rate = rowData[i].RECV_RATE;
                var l_recv_tr_amt = rowData[i].RECV_FAMT;
                var l_recv_bk_amt = rowData[i].RECV_AMT;
                var l_bk_rate = rowData[i].BK_RATE;
                var l_recv_bk_amt = Number(l_recv_tr_amt * l_recv_rate / l_bk_rate);
                if (l_recv_ccy != l_tr_ccy && l_recv_ccy == "VND") {
                    l_recv_bk_amt = Number(l_tr_amt * l_ex_rate_by_tr_ccy / l_bk_rate);
                    // console.log('vng-154-dvg^_^: > file: 6060022.vue > line 1408 > OnCalculateMethod > _recv_bk_amt', l_recv_bk_amt);
                    l_recv_tr_amt = l_recv_bk_amt;
                    rowData[i].RECV_FAMT = Number(l_recv_tr_amt);
                }

                // var l_recv_bk_amt = FormatCalculate(lstBook_ccy.value, l_recv_bk_amt);

                rowData[i].RECV_AMT = Number(l_recv_bk_amt);

                var l_ar_bk_amt = rowData[i].TR_AMT;
                // var l_ar_bk_amt = FormatCalculate(lstBook_ccy.value, l_ar_bk_amt);

                rowData[i].DIFF = Number(l_recv_bk_amt - l_ar_bk_amt);

                // rowData[i].RECV_RATE = await this.OnGetRate(rowData[i].RECV_CCY, rowData[i].RECV_DATE)
                var rate = Number(rowData[i].RECV_RATE);
                var tr_rate = Number(rowData[i].TR_RATE); // Trans Rate
                var dr_famt = Number(rowData[i].RECV_FAMT); // Recv Trans 
                if (rate != tr_rate) {
                    rowData[i].FGED_YN = 'Y'; // Diff Ex. Rate
                    rowData[i].DIFF = Math.round(Number((tr_rate - rate) * dr_famt)); // Diff Ex. Rate
                    if (l_recv_ccy != l_tr_ccy && l_recv_ccy == "VND") {
                        rowData[i].DIFF = Number(l_recv_bk_amt - l_ar_bk_amt); // Diff Ex. Rate
                    }
                    rowData[i].RECV_AMT = Math.round(Number(rate * dr_famt)); // 
                } else {
                    rowData[i].FGED_YN = 'N'; // Diff Ex. Rate
                    rowData[i].DIFF = 0; // Diff Ex. Rate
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
            if (this.chk_auto == "N" && this.txt_VoucherNo == '') {
                this.$refs.alertDialog.showAlert("error", "Error", "Please_input_voucher_no");
                return false;
            }
            if (this.txt_Description == "") {
                this.$refs.alertDialog.showAlert("error", "Error", "Description_is_not_null");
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
            var rowData = this.$refs.gridMethod.getSelectRowsData();

            if (rowData.length == 0) {
                this.$refs.alertDialog.showAlert("error", "Error", "Please_select_check_SEQ_for_update_collection");
                return false;
            }
            var k = rowData.length;
            this.txt_str = "";
            this.txt_index = 0;

            for (var i = 0; i < rowData.length; i++) {
                rowData[i]._rowstatus = 'I';
                if (rowData[i].CONFIRM_YN == 'Y') {
                    this.txt_str = this.txt_str + rowData[i].TAC_CARECV_PK + ",";
                    rowData[i].TAC_BFDEPOMT_PK = this.sel_Bank;
                    this.txt_index = this.txt_index + 1;
                }

            }
            //console.log('check ', this.txt_str);
            // console.log('check ', rowData.length);
            /*if (k > 1) {

                var data_i, data_j, i;

                for (var i = 0; i < rowData.length - 1; i++) {

                    for (var j = i + 1; j < rowData.length; j++) {

                        data_i = rowData[i].VOUCHERNO;
                        data_j = rowData[j].VOUCHERNO;

                        if (data_i != data_j) {

                            this.$refs.alertDialog.showAlert("error", "Error", "Voucher_no_not_the_same_of_2_seq", ": " + rowData[i].PK + " / " + rowData[j].PK);
                            return false;
                        }

                        data_i = rowData[i].TR_CCY;
                        data_j = rowData[i].TR_CCY;
                        if (data_i != data_j) {
                            this.$refs.alertDialog.showAlert("error", "Error", "AR_CCY_not_the_same_of_2_seq", ": " + rowData[i].PK + " / " + rowData[j].PK);
                            return false;
                        }
                    }
                }
            }*/
            return true;
        },
        returnAR(obj) {
            // console.log(obj)
            for (var i = 0; i < obj.length; i++) {
                //console.log('obj[i]', obj[i])
                this.txt_TAC_CARECV_PK = this.txt_TAC_CARECV_PK + obj[i].TAC_CARECV_PK + ",";

            }

            this.onClick("SEARCH");
        },
        async OnConfirm() {
            switch (this.txt_Action) {
                case "UPDATE_DEBIT":
                    this.$refs.gridDebit.saveData();
                    this.saveDsoCtl();
                    break;
                case "DELETE_DEBIT":
                    this.$refs.gridDebit.deleteRows();
                    this.$refs.gridDebit.saveData();
                    this.showCtl = false;
                    break;
                case "UPDATE_CREDIT":
                    this.$refs.gridCredit.saveData();
                    this.saveDsoCtl();
                    break;
                case "DELETE_CREDIT":
                    this.$refs.gridCredit.deleteRows();
                    this.$refs.gridCredit.saveData();
                    this.showCtl = false;
                    break;
                case "TREAMENT":
                    //this.$refs.grdControl.saveData();
                    this.onSaveCtl()
                    break;
            }
        },
        toggleCtl() {
            if (this.showCtl == true) {
                this.showCtl = false;
                this.ctlCols = 0;
            } else {
                this.showCtl = true;
                this.ctlCols = 4;
            }
        },
        OnCellDRCR(item) {
            // console.log(item);

            this.DRCR_PK = item.data.PK;
            this.ACC_DRCR_PK = item.data.TAC_ABACCTCODE_PK;
            this.DRCR_TYPE = item.data.DRCR_TYPE;
            //this.MST_PK
            this.selectedRowDetail = {
                ...item
            };
            this.searchCtl(
                this.DRCR_PK,
                this.ACC_DRCR_PK,
                this.DRCR_TYPE
            );
            //this.$refs.grdControl.loadData();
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
        cellDblClickgridMethod(row) {
            if (row.column.dataField === "VAT_ACCOUNT") {
                this.itemClickRow = row;
                this.multiSelectMode = false;
                this.$refs.accountDialog1.dialogIsShow = true;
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
        mappingAccountTab1(item) {
            this.$refs.gridMethod.setCellValue("VAT_ACCOUNT", item.AC_CD + " - " + item.AC_NM, this.itemClickRow.data.PK);
            this.$refs.gridMethod.setCellValue("TAC_ABACCTCODE_PK_VAT", item.PK, this.itemClickRow.data.PK);
        },
        // mappingBank(item) {
        //     this.$refs.gridMethod.setCellValue("VAT_ACCOUNT", item.AC_CD + " - " + item.AC_NM, this.itemClickRow.data.PK);
        //     this.$refs.gridMethod.setCellValue("TAC_ABACCTCODE_PK", item.PK, this.itemClickRow.data.PK);
        // },
        mappingAccount(item) {
            if (!this.multiSelectMode) {
                if (this.selectedGrid == "D") {
                    // console.log(row);
                    this.$refs.gridDebit.setCellValue(
                        "ACCD",
                        item.AC_CD,
                        this.itemClickRow.data.PK
                    );
                    this.$refs.gridDebit.setCellValue(
                        "ACNM",
                        item.AC_NM,
                        this.itemClickRow.data.PK
                    );
                } else {
                    this.$refs.gridCredit.setCellValue(
                        "ACCD",
                        item.AC_CD,
                        this.itemClickRow.data.PK
                    );
                    this.$refs.gridCredit.setCellValue(
                        "ACNM",
                        item.AC_NM,
                        this.itemClickRow.data.PK
                    );
                }
            } else {
                if (this.selectedGrid == "D") {
                    //console.log(item);
                    let ord = 0;
                    if (this.$refs.gridDebit.getDataSource().length > 0) {
                        ord = this.$refs.gridDebit.getDataSource()[this.$refs.gridDebit.getDataSource().length - 1].DRCR_ORD;
                    }
                    item.forEach((e) => {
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
                            TAC_CARECVH_PK: this.MST_PK,
                            DRCR_ORD: ord,
                            DRCR_TYPE: "D",
                            TFN_EPPAY_PK: this.TAC_CARECVTR_PK,
                            TCO_COMPANY_PK: this.sel_Company,
                            FGED_YN: '',
                            BK_RATE: this.txt_BookRate,
                            TAC_CARECVTR_PK: '',
                        });
                    });
                    this.$refs.gridDebit.getDataGridViewControl().refresh();
                } else {
                    //console.log(item);
                    let ord = 0;
                    if (this.$refs.gridCredit.getDataSource().length > 0) {
                        ord = this.$refs.gridCredit.getDataSource()[this.$refs.gridCredit.getDataSource().length - 1].DRCR_ORD;
                    }
                    item.forEach((e) => {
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
                            TAC_CARECVH_PK: this.MST_PK,
                            DRCR_ORD: ord,
                            DRCR_TYPE: "C",
                            TFN_EPPAY_PK: this.TAC_CARECVTR_PK,
                            TCO_COMPANY_PK: this.sel_Company,
                            FGED_YN: '',
                            BK_RATE: this.txt_BookRate,
                            TAC_CARECVTR_PK: '',
                        });
                    });
                    this.$refs.gridCredit.getDataGridViewControl().refresh();
                }
            }
        },
        //control item 
        async searchCtl(p_tac_hgtrd_pk, p_tac_abacctcode_pk, p_drcr_type) {
            p_tac_hgtrd_pk = p_tac_hgtrd_pk.toString().indexOf("-") > 0 ? "" : p_tac_hgtrd_pk;
            let dso = {
                type: "grid",
                selpro: "ac_sel_6060022_control",
                para: [p_tac_hgtrd_pk, p_tac_abacctcode_pk, p_drcr_type]
            };

            let rows = await this._dsoCall(dso, "select", false);
            if (rows.length > 0) {
                this.ctlList = rows;
                this.showCtl = true;
                this.ctlCols = 4;

                this.ctlList.forEach(e => {
                    if (!e.ITEM_CODE && this.txt_CusPk > 0)
                        if (e.ITEM_ALIAS == "CUSTOMER") {
                            e.ITEM_CODE = this.txt_CusCd;
                            e.ITEM_NAME = this.txt_CusNm;
                            e.TABLE_NM = "TCO_BUSPARTNER";
                            e.TABLE_PK = this.txt_CusPk;
                            e._rowstatus = "u";
                        } else if (e.ITEM_ALIAS == "CUSTOMER NAME") {
                        e.ITEM_CODE = this.txt_CusNm;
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
        async onSaveCtl() {

            this.$refs.grdControl.instance.saveEditData().then(async () => {
                if (!this.validateControl()) {
                    return;
                }
                const pk = "" + this.selectedRowDetail.data.PK;
                //console.log(this.selectedRowDetail)
                //console.log(this.selectedRowDetail)
                if (this.selectedRowDetail.data.DRCR_TYPE == "C") {
                    this.$refs.gridCredit.saveData();

                }
                if (this.selectedRowDetail.data.DRCR_TYPE == "D") {
                    this.$refs.gridDebit.saveData();
                }
            });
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
        afterSaveCrt() {
            if (this.txt_Action == 'UPDATE_CREDIT' || this.txt_Action == 'UPDATE_DEBIT' || this.txt_Action == 'TREAMENT') {

                //console.log('getDataSource',this.$refs.gridDebit.getDataSource());
                this.saveDsoCtl();
            }
        },
        async saveDsoCtl() {
            if (this.ctlList.length == 0) {
                return;
            }
            if (!this.validateControl()) {
                return;
            }
            if (this.selectedRowDetail.data.DRCR_TYPE == "D") {
                var debitList = this.$refs.gridDebit.getDataSource()
                //console.log('debitList',debitList);
                debitList.forEach(e => {
                    //console.log(e.TAC_ABACCTCODE_PK);
                    //console.log(this.selectedRowDetail.data.TAC_ABACCTCODE_PK);
                    if (e.TAC_ABACCTCODE_PK == this.selectedRowDetail.data.TAC_ABACCTCODE_PK) {
                        this.DRCR_PK = e.PK;
                    }
                });

            } else if (this.selectedRowDetail.data.DRCR_TYPE == "C") {
                var creditList = this.$refs.gridCredit.getDataSource()
                creditList.forEach(e => {
                    if (e.TAC_ABACCTCODE_PK == this.selectedRowDetail.data.TAC_ABACCTCODE_PK) {
                        this.DRCR_PK = e.PK;
                    }
                });
            }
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
                    e.TAC_CARECVD_PK = this.DRCR_PK;
                }
                this.ctlList_formatNumber("C");
            });
            const dso = {
                type: "grid",
                selpro: "ac_sel_6060022_control",
                updpro: "ac_upd_6060022_control",
                para: [
                    this.DRCR_PK, this.ACC_DRCR_PK, this.DRCR_TYPE
                    // tac_hgtrd_pk,
                    // this.selectedRowDetail.data.TAC_ABACCTCODE_PK,
                    // this.selectedRowDetail.data.DRCR_TYPE
                ],
                elname: [
                    "_rowstatus",
                    "PK",
                    "TAC_CARECVD_PK",
                    "TAC_ABACCTITEM_PK",
                    "ITEM_CODE",
                    "ITEM_NAME",
                    "TABLE_NM",
                    "TABLE_PK"
                ],
                data: this.ctlList
            };
            const result = await this._dsoCall(dso, "update", false);
            if (result) {
                this.ctlList = result;
                this.ctlList_formatNumber("F");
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
        openPartnerDialog(type) {

            this.partnerDialogType = type;
            this.$refs.partnerDialog.dialogIsShow = true;
        },
        cellControlDblClick(row) {

            this.selectedRow = {
                ...row
            }; // alert(this.selectedRow.data.TAC_ABACCTITEM_PK )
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
                this.moreParas = [this.txt_CusPk]; //[this.mstData.TCO_BUSPARTNER_PK];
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
                this.moreParas = [this.txt_CusPk]; //[this.mstData.TCO_BUSPARTNER_PK];
                this.autoSearch = false;
                this.$refs.refDynamicDialog.dialogIsShow = true;
            } else if (this.selectedRow.data.ITEM_ALIAS == 'APPLY INVOICE') {
                this.accountItem = {
                    PK: this.selectedRowDetail.data.TAC_ABACCTCODE_PK,
                    CODE: this.selectedRowDetail.data.AC_CD,
                    NAME: this.selectedRowDetail.data.AC_NM
                };
                this.PartnerItem = {
                    PK: this.txt_CusPk, //this.mstData.TCO_BUSPARTNER_PK,
                    CODE: this.txt_CusCd, //this.mstData.PARTNER_ID,
                    NAME: this.txt_CusNm, //this.mstData.PARTNER_NAME 
                };
                this.getCcy = this.selectedRowDetail.data.CCY;
                this.$refs.ctrlapplyinvoice.dialogIsShow = true;

            } else if (this.selectedRow.data.ITEM_ALIAS == "BUDGET TYPE") {
                this.dynamicHeader = this.BuildDynamicHeader("BUDGET_TYPE");
                this.dialogTitle = this.$t("budget_type");
                this.codeLabel = this.$t("budget_nm");
                this.nameLabel = this.$t("budget_cd");
                this.procedure = "AC_SEL_BUDGETTYPE_POP";
                this.moreParas = [this.txt_TransPk, this.selectedRowDetail.data.TAC_ABACCTCODE_PK];
                this.autoSearch = true;
                this.$refs.refDynamicDialog.dialogIsShow = true;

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
        callBackPLCenter(item) {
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
        returnApplyInvoiceInfo(item) {
            for (let i = 0; i < this.ctlList.length; i++) {
                var ctlList_ITEM_ALIAS = this.ctlList[i].ITEM_ALIAS;
                if (ctlList_ITEM_ALIAS == 'INVOICE DATE') {
                    this.ctlList[i].ITEM_CODE = item.INVOICE_DATE2;
                } else if (ctlList_ITEM_ALIAS == 'INVOICE NO') {
                    this.ctlList[i].ITEM_CODE = item.INVOICE_NO;
                } else if (ctlList_ITEM_ALIAS == 'SERIAL NO') {
                    this.ctlList[i].ITEM_CODE = SERIAL_NO;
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
        updateRowStatusControl(row) {
            this.ctlList_formatNumber("F");
            if (!row.cancel) {
                if (row.data._rowstatus !== "i") {
                    row.data._rowstatus = "u";
                }
            }
        },
        onRowPreparedCtl(e) {
            if (e.rowType == "data") {
                if (e.data.MANDATORY_YN == "Y") {
                    e.rowElement.style.fontWeight = "bold";
                }
            }
        },
        onRowDblClick({
            rowType,
            data
        }) {
            if (rowType === "data") {
                this.currentSeq = data.TAC_HGTRH_PK
                this.seqArray = this.$refs.gridReceive.getDataSource().map(x => x.TAC_HGTRH_PK)
                this.$refs.accountSlipDialog.dialogIsShow = true
            }
        },
        /* ---------------------*/
        afterLoad(e) {
            this.txt_TAC_CARECV_PK = "";
            let l_total_trans = 0;
            let l_total_trans_recv = 0;
            let l_total_trans_fee = 0;
            let l_total_trans_vat = 0;
            var rowData_method = this.$refs.gridMethod.getDataSource();
            var l_remark = rowData_method.length > 0 ? rowData_method[rowData_method.length - 1].REMARK : '',
                l_remark2 = rowData_method.length > 0 ? rowData_method[rowData_method.length - 1].REMARK2 : '';


            for (var i = 0; i < rowData_method.length; i++) {
                rowData_method[i].RECV_TYPE = this.sel_Method;
                rowData_method[i].RECV_DATE = this.dt_dttrs;
                rowData_method[i].TAC_BFDEPOMT_PK = this.sel_Bank;
                rowData_method[i].RECV_CCY = this.sel_Ccy;
                rowData_method[i].RECV_RATE = this.txt_RecRate;
                rowData_method[i].BANK_TR_CCY = this.sel_Ccy;
                rowData_method[i].BANK_TR_RATE = this.getExchangeRate(this.sel_Ccy, 'TTS_RATE');
                l_total_trans_recv = l_total_trans_recv + Number(rowData_method[i].RECV_FAMT);
                l_total_trans_fee = l_total_trans_fee + Number(rowData_method[i].BANK_FEE_FAMT);	
                l_total_trans_vat = l_total_trans_vat + Number(rowData_method[i].BANK_FEE_VAT_FAMT);
                l_total_trans	= l_total_trans_recv - l_total_trans_fee - l_total_trans_vat;
                // rowData_method[i].BANK_TR_RATE = this.getExchangeRate(this.sel_Ccy, 'TTB_RATE');
                // var tr_amt = rowData_method[i].RECV_FAMT;
                // var tr_bamt = tr_amt * this.txt_RecRate;
                // rowData_method[i].RECV_AMT = tr_bamt;
                // l_remark = rowData_method[i].REMARK;
                // l_remark2 = rowData_method[i].REMARK2;
                // console.log('this.sel_Bank:', this.sel_Bank);
            }
            this.OnCalculateMethod();
            setTimeout(() => {
                this.OnCalculateMethodBank();
            }, 1000);
            this.txt_Description = l_remark;
            this.txt_LDescription = l_remark2;
            this.txt_total_trans = l_total_trans;
        },
        afterLoadProcess(e) {
            this.MST_PK = 0;
            // this.dt_trdate_t2 = item.data.TR_DATE;
            this.$refs.gridDebit.loadData();
            this.$refs.gridCredit.loadData();
        },
        OnSumNETREVCAMT(){
            let l_total_trans = 0;
            let l_total_trans_recv = 0;
            let l_total_trans_fee = 0;
            let l_total_trans_vat = 0;
            for (var i = 0; i < this.$refs.gridMethod.getDataSource().length; i++) {
                var item = this.$refs.gridMethod.getDataSource()[i];
                    l_total_trans_recv = l_total_trans_recv + Number(item.RECV_FAMT);
                    l_total_trans_fee = l_total_trans_fee + Number(item.BANK_FEE_AMT); 
                    l_total_trans_vat = l_total_trans_vat+ Number(item.BANK_FEE_VAT_AMT);
            }
            l_total_trans	= l_total_trans_recv - l_total_trans_fee - l_total_trans_vat;
            this.txt_total_trans = l_total_trans;
        },
        async OnPrint() {
            if (this.tabs != "2") return;
            var company_info = this.cbo_Company.find(x => x.PK == this.sel_Company);
            const lst_print_amt_info = await this._getCommonCode("TPS0055", 0);
            const print_amt_info = lst_print_amt_info.find(x => x.DEF_YN == "Y");
            const lst_CIRCULARS = await this._getCommonCode("AC150001", 0);
            const CIRCULARS_info = lst_CIRCULARS[0].CODE;
            // const cbo_ReportExcel = await this._getCommonCode("ACRPT01", this.sel_Company);
            // var report_info = cbo_ReportExcel.find(x => x.CODE == "6060022");
            // if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
            //     var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01/6060022";
            //     this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
            //     return;
            // }
            var report_info = this.cbo_Report.find(x => x.CODE == this.sel_Report);
            var R_FILE_TYPE = (report_info.VAL8 == '' || report_info.VAL8 == 'null' || report_info.VAL8 == null ? '.xlsx' : report_info.VAL8); // report type
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "GFQC0016";
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                return;
            }
            var param = [{
                P_RPT_ID: report_info.VAL1,
                P_RPT_URL: report_info.VAL2,
                P_RPT_FILE: report_info.VAL3,
                P_FILE_TYPE: R_FILE_TYPE,
                P_COMP_ID: company_info.PARTNER_ID,
                P_COMP_NM: company_info.TEXT,
                P_COMP_TAX: company_info.TAX_CODE,
                P_COMP_ADD: company_info.ADDR2,
                P_COMPANY: this.sel_Company,
                P_SEQ: this.txt_Tac_Hgtrh_Pk,
                P_MASTER_PK: this.txt_Tac_Hgtrh_Pk,
                P_CIRCULARS: CIRCULARS_info,
                P_PRINT_AMOUNT: print_amt_info.CODE,
                P_BOOK_CCY: this.txt_BookCcy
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
        },
        onDisplayTab(obj) {
            switch (obj) {
                case "DEBIT": {
                    this.btnDebit = this.showDebit ? 'skip_prev' : 'skip_next';
                    this.showDebit = !this.showDebit;
                    break;
                }
                case "CREDIT": {
                    this.btnCredit = this.showCredit ? 'skip_prev' : 'skip_next';
                    this.showCredit = !this.showCredit;
                    break;
                }
                case "PROCESS": {
                    this.btnProcess = this.showProcess ? 'skip_prev' : 'skip_next';
                    this.showProcess = !this.showProcess;
                    break;
                }
            }
        },
    }
}
/*==================================================================== END export default  ========================================================================================*/
</script><!-- === vng-154 dvg ===-->
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
