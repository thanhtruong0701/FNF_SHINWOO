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
                                <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" />
                            </v-col>
                            <v-spacer />
                            <v-col cols="3">
                                <div class='d-flex'>
                                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnClick('SEARCH_LEFT')" />
                                </div>
                            </v-col>
                        </v-row>
                        <v-row dense class='pl-1 pr-1'>
                            <v-col cols="9">
                                <BaseSelect :label="$t('biz_place')" v-model="sel_SearchBizPlace" :lstData="cbo_SearchBizPlace" item-text="TEXT" item-value="PK" />
                            </v-col>
                            <v-col cols="3">
                                <BaseInput :label="$t('seq')" v-model="txt_Seq" @keyPressEnter="OnClick('SEARCH_LEFT')" />
                            </v-col>
                        </v-row>
                        <v-row dense class='pl-1 pr-1'>
                            <v-col cols="4">
                                <BaseDatePicker start :label="$t('from')" v-model="dt_FromDate" />
                            </v-col>
                            <v-col cols="4">
                                <BaseDatePicker default :label="$t('to')" v-model="dt_ToDate" />
                            </v-col>
                            <v-col cols="4">
                                <BaseInput :label="$t('declareno')" v-model="txt_DeclareNo" @keyPressEnter="OnClick('SEARCH_LEFT')" />
                            </v-col>
                        </v-row>
                        <v-row dense class='pl-1 pr-1'>
                            <v-col cols="8">
                                <BaseInput :label="$t('vender')" v-model="txt_Vender" @dblClick="OpenPopup('VENDER')">
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="OpenPopup('VENDER')">mdi-window-restore</v-icon>
                                            </template>
                                        </v-tooltip>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="txt_Vender">mdi-eraser</v-icon>
                                            </template>
                                        </v-tooltip>
                                    </template>
                                </BaseInput>
                            </v-col>
                            <v-col cols="4">
                                <BaseInput :label="$t('voucher_no')" v-model="txt_VoucherNo" @keyPressEnter="OnClick('SEARCH_LEFT')" />
                            </v-col>
                        </v-row>
                        <v-row dense class='pl-1 pr-1'>
                            <v-col cols="4">
                                <BaseSelect :label="$t('status')" v-model="sel_Status" :lstData="cbo_Status" item-text="NAME" item-value="CODE" />
                            </v-col>
                            <v-col cols="8">
                                <BaseInput :label="$t('invoiceno')" v-model="txt_InvoiceNo" @keyPressEnter="OnClick('SEARCH_LEFT')" />
                            </v-col>
                        </v-row>
                    </v-card>
                    <!--left table-->
                    <v-row dense class="pa-1">
                        <v-col cols="12">
                            <DataGridView ref="grdDataLeft" :header="grdHeaderLeft" sel_procedure="AC_SEL_6050050_MST_SEARCH_NC" select_mode="Single" :filter_paras="[
                                sel_Company, sel_SearchBizPlace, txt_Seq, dt_FromDate, dt_ToDate, txt_DeclareNo, txt_Vender, txt_VoucherNo, sel_Status, txt_InvoiceNo    
                                ]" :max_height="limitHeight-40" @cellClick="OnCellClickGridLeft" />
                        </v-col>
                    </v-row>
                </v-col>
            </v-row>
        </v-col>
        <v-col class="pa-1" :cols="12 - leftCols">
            <v-row dense>
                <v-col cols="12">
                    <v-card>
                        <v-row dense class="pa-1">
                            <BaseButton :icon_type="btnIconType" :disabled="isProcessing" btn_type='icon' @onclick="toggleLeft" />
                            <v-spacer />
                            <div class="d-flex">
                                <BaseButton icon_type="popup" :btn_text="$t('accounting_slip')" :disabled="isProcessing || mstData.TR_STATUS != '2'" @onclick="$refs.accountSlipDialog.dialogIsShow = true" />
                                <BaseButton icon_type="new" :btn_text="$t('addnew')" :disabled="isProcessing" @onclick="OnClick('MNEW')" />
                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btnStatus || isProcessing" @onclick="OnClick('MSAVE')" />
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="(mstData.TR_STATUS != '1' && mstData.TR_STATUS != '3')|| isProcessing " @onclick="OnClick('MDELETE')" />
                                <BaseButton icon_type="copy" :btn_text="$t('copy')" :disabled="isProcessing" @onclick="OnClick('MCOPY')" />

                                <BaseButton icon_type="confirm" :btn_text="$t('confirm')" :disabled="mstData.TR_STATUS != '1' || isProcessing" @onclick="OnClick('MCONFIRM')" />
                                <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="mstData.TR_STATUS != '2' || isProcessing" @onclick="OnClick('MCANCEL')" />
                                <BaseButton icon_type="replicate" :btn_text="$t('replicate')" :disabled="mstData.TR_STATUS != '3' ||isProcessing" @onclick="OnClick('MREPLICATE')" />
                                <BaseButton :icon_type="btnReportIco" :btn_text="btnReportNM" :disabled="isProcessing" @onclick="OnClick('MPRINT')" />
                            </div>
                        </v-row>
                        <v-row dense class="pl-1 pr-1">
                            <v-col cols="3">
                                <BaseSelect :label="$t('company')" v-model="mstData.TCO_COMPANY_PK" :lstData="cbo_Company" item-text="TEXT" item-value="PK" mandatory validate-on-blur :rules="validationRule.require" />
                            </v-col>
                            <v-col cols="2">
                                <BaseSelect :label="$t('biz_place')" v-model="mstData.TCO_BUSPLACE_PK" :lstData="cbo_BizPlace" item-text="TEXT" item-value="PK" mandatory validate-on-blur :rules="validationRule.require" />
                            </v-col>
                            <v-col cols="1">
                                <BaseDatePicker default :label="$t('trans_date')" v-model="mstData.TR_DATE" :rules="validationRule.require" mandatory :clearable="false" @change="OnChange('TR_CCY')" />
                            </v-col>
                            <v-col cols="1">
                                <BaseInput ref="status" :label="$t('status')" disabled :value="_formatSlipStatus(mstData.TR_STATUS)" />
                            </v-col>
                            <v-col cols="1">
                                <BaseCheckbox v-model="mstData.AUTO_YN" :label="$t('auto')" true-value="Y" false-value="N" />
                            </v-col>
                            <v-col cols="1">
                                <BaseSelect :label="$t('voucher_type')" v-model="mstData.VOUCHER_TYPE" :lstData="cbo_Voucher" item-text="NAME" item-value="CODE" />
                            </v-col>
                            <v-col cols="1">
                                <BaseInput :label="$t('voucher_no')" :disabled="mstData.AUTO_YN == 'Y'" v-model="mstData.VOUCHERNO" />
                            </v-col>
                            <v-col cols="1">
                                <BaseInput :label="$t('seq')" v-model="mstData.TAC_HGTRH_PK" @keyPressEnter="OnClick('RIGHT_DATA')" />
                            </v-col>
                            <v-col cols="1">
                                <BaseSelect :label="$t('report_type')" v-model="selectedReportType" :lstData="reportTypeList" item-text="NAME" item-value="CODE" />
                            </v-col>
                        </v-row>
                        <v-row dense class="pl-1 pr-1">
                            <v-col cols="3">
                                <BaseInput :label="$t('vendor')" v-model="mstData.BUSPARTNER_CDNM" @dblClick="OpenPopup('BUSPARTNER_CDNM')" mandatory :clearable="false">
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="OpenPopup('BUSPARTNER_CDNM')">mdi-window-restore</v-icon>
                                            </template>
                                        </v-tooltip>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="mstData.BUSPARTNER_CDNM='',mstData.BUSPARTNER_PK=''">mdi-eraser</v-icon>
                                            </template>
                                        </v-tooltip>
                                    </template>
                                </BaseInput>
                            </v-col>
                            <v-col cols="3">
                                <BaseInput :label="$t('ap')" v-model="mstData.AP_CDNM" @dblClick="OpenPopup('AP_CDNM')" :clearable="false">
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="OpenPopup('AP_CDNM')">mdi-window-restore</v-icon>
                                            </template>
                                        </v-tooltip>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="mstData.AP_CDNM ='', mstData.AP_PK=''">mdi-eraser</v-icon>
                                            </template>
                                        </v-tooltip>
                                    </template>
                                </BaseInput>
                            </v-col>
                            <v-col cols="3">
                                <BaseInput :label="$t('delivery')" v-model="mstData.DELI_CDNM" @dblClick="OpenPopup('DELI_CDNM')" :clearable="false">
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="OpenPopup('DELI_CDNM')">mdi-window-restore</v-icon>
                                            </template>
                                        </v-tooltip>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="mstData.DELI_CDNM='',mstData.DELI_PK=''">mdi-eraser</v-icon>
                                            </template>
                                        </v-tooltip>
                                    </template>
                                </BaseInput>
                            </v-col>
                            <v-col cols="3">
                                <BaseInput :label="$t('paid_to')" v-model="mstData.PAID_CDNM" @dblClick="OpenPopup('PAID_CDNM')" :clearable="false">
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="OpenPopup('PAID_CDNM')">mdi-window-restore</v-icon>
                                            </template>
                                        </v-tooltip>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="mstData.PAID_CDNM='',mstData.PAID_PK=''">mdi-eraser</v-icon>
                                            </template>
                                        </v-tooltip>
                                    </template>
                                </BaseInput>
                            </v-col>
                        </v-row>
                        <v-row dense class="pl-1 pr-1">

                            <v-col cols="4">
                                <BaseInput :label="$t('description')" v-model="mstData.DESCRIPTION" mandatory />
                            </v-col>
                            <v-col cols="4">
                                <BaseInput :label="$t('description_local')" v-model="mstData.DESCRIPTION_LOCAL" mandatory />
                            </v-col>
                            <v-col cols="3">
                                <BaseInput :label="$t('account_ap')" v-model="mstData.AC_AP_CDNM" @dblClick="OpenPopup('AC_AP_CDNM')" :clearable="false">
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="OpenPopup('AC_AP_CDNM')">mdi-window-restore</v-icon>
                                            </template>
                                        </v-tooltip>
                                    </template>
                                </BaseInput>
                            </v-col>
                            <v-col cols="1">
                                <BaseCheckbox v-model="mstData.FOB_YN" :label="$t('fob_price')" true-value="Y" false-value="N" @change="OnChangeFOB" />
                            </v-col>
                        </v-row>

                        <v-row dense class="pl-1 pr-1">
                            <v-col cols="3">
                                <BaseInput :label="$t('vat_custom_office')" v-model="mstData.VAT_CUSTOM_CDNM" @dblClick="OpenPopup('VAT_CUSTOM_CDNM')" :clearable="false">
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="OpenPopup('VAT_CUSTOM_CDNM')">mdi-window-restore</v-icon>
                                            </template>
                                        </v-tooltip>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="mstData.VAT_CUSTOM_CDNM='',mstData.VAT_CUSTOM_PK='' ">mdi-eraser</v-icon>
                                            </template>
                                        </v-tooltip>
                                    </template>
                                </BaseInput>
                            </v-col>
                            <v-col cols="1">
                                <BaseInput :label="$t('serial_no')" v-model="mstData.SERIAL_NO" />
                            </v-col>
                            <v-col cols="1">
                                <BaseDatePicker default :label="$t('invoice_date')" v-model="mstData.INVOICE_DATE" :rules="validationRule.require" mandatory :clearable="false" />
                            </v-col>
                            <v-col cols="1">
                                <BaseInput :label="$t('invoice_no')" v-model="mstData.INVOICE_NO" />
                            </v-col>
                            <v-col cols="1">
                                <BaseSelect :label="$t('var_tax')" v-model="mstData.AP_TAX" :lstData="cbo_ApTax" item-text="NAME" item-value="CODE" />
                            </v-col>
                            <v-col cols="1">
                                <BaseInput :label="$t('declare_no')" v-model="mstData.DECLARE_NO" />
                            </v-col>
                            <v-col cols="2">
                                <BaseInput :label="$t('ship_by')" v-model="mstData.SHIP_BY_IDNM" @dblClick="OpenPopup('SHIP_BY')" readonly>
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="mstData.TCO_BUSPARTNER_PK_SHIP='',mstData.SHIP_BY_IDNM='' ">mdi-eraser</v-icon>
                                            </template>
                                        </v-tooltip>
                                    </template>
                                </BaseInput>
                            </v-col>
                            <v-col cols="2">
                                <BaseInput :label="$t('imp_acc')" v-model="txt_FillImportAcc" @dblClick="OpenPopup('FILL_IMPACC')" readonly>
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="OnClick('FILL_IMPACC')">mdi-arrow-down-bold-circle</v-icon>
                                            </template>
                                        </v-tooltip>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="txt_FillImportAcc='',txt_FillImportAccCD='',txt_FillImportAccNM='',txt_FillImportAccPK='' ">mdi-eraser</v-icon>
                                            </template>
                                        </v-tooltip>
                                    </template>
                                </BaseInput>
                            </v-col>
                        </v-row>
                        <v-row dense class="pl-1 pr-1">
                            <v-col cols="1">
                                <BaseSelect :label="$t('tr_ccy')" v-model="mstData.TR_CCY" :lstData="cbo_TransCcy" item-text="CODE" item-value="CODE" mandatory @change="OnChange('TR_CCY')" />
                            </v-col>
                            <v-col cols="1">
                                <BaseInput :label="$t('tr_rate')" mandatory v-model="mstData.TR_RATE" :clearable="false" number />
                            </v-col>
                            <v-col cols="1">
                                <BaseInput :label="$t('tr_rate_tax')" mandatory v-model="mstData.TR_RATE_TAX" :clearable="false" number />
                            </v-col>
                            <v-col cols="1">
                                <BaseDatePicker default :label="$t('takein_date')" v-model="mstData.TAKEIN_DATE" @change="OnChange('OnChangeTransDT')" />
                            </v-col>
                            <v-col cols="1">
                                <BaseInput default :label="$t('duedt_exp')" v-model="mstData.MAT_DUEDT_EXP"/>
                            </v-col>
                            <v-col cols="1">
                                <BaseDatePicker default :label="$t('due_date')" v-model="mstData.MAT_DUE_DATE" @change="OnChange('OnDueDate')" />
                            </v-col>
                            <v-col cols="2">
                                <BaseInput :label="$t('pl')" v-model="txt_FillPL" @dblClick="OpenPopup('FILL_PL')" readonly>
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="OnClick('FILL_PL')">mdi-arrow-down-bold-circle</v-icon>
                                            </template>
                                        </v-tooltip>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="txt_FillPL='',txt_FillPLCD='',txt_FillPLNM='',txt_FillPLPK='' ">mdi-eraser</v-icon>
                                            </template>
                                        </v-tooltip>
                                    </template>
                                </BaseInput>
                            </v-col>
                            <v-col cols="2">
                                <BaseInput :label="$t('allocate_acc')" v-model="mstData.AC_CDNM_SHIP" @dblClick="OpenPopup('AC_CDNM_SHIP')" readonly>
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="mstData.TAC_ABACCTCODE_PK_SHIP='',mstData.AC_CDNM_SHIP='' ">mdi-eraser</v-icon>
                                            </template>
                                        </v-tooltip>
                                    </template>
                                </BaseInput>
                            </v-col>
                            <v-col cols="2">
                                <BaseInput :label="$t('vat_acc')" v-model="txt_FillVatAcc" @dblClick="OpenPopup('FILL_VATACC')" readonly>
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="OnClick('FILL_VATACC')">mdi-arrow-down-bold-circle</v-icon>
                                            </template>
                                        </v-tooltip>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="txt_FillVatAcc='',txt_FillVatAccCD='',txt_FillVatAccNM='',txt_FillVatAccPK='' ">mdi-eraser</v-icon>
                                            </template>
                                        </v-tooltip>
                                    </template>
                                </BaseInput>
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
                                        <v-col cols="1">
                                            <BaseSelect :label="$t('vat_ccy')" v-model="sel_VatCcy" :lstData="cbo_VatCcy" item-text="CODE" item-value="CODE" readonly disabled />
                                        </v-col>
                                        <v-col cols="1">
                                            <BaseInput :label="$t('vat_rate')" v-model="mstData.TAX_EX_RATE" :clearable="false" number />
                                        </v-col>
                                        <v-col cols="1">
                                            <BaseSelect :label="$t('bk_ccy')" v-model="sel_BookCcy" :lstData="cbo_BooksCcy" item-text="CODE" item-value="CODE" readonly disabled />
                                        </v-col>
                                        <v-col cols="1">
                                            <BaseInput :label="$t('bk_rate')" v-model="mstData.BK_RATE" :clearable="false" number />
                                        </v-col>
                                        <v-col cols="3">
                                            <BaseInput :label="$t('trans_type')" disabled v-model="mstData.TR_TYPE_NM" mandatory validate-on-blur :rules="validationRule.require" />
                                        </v-col>
                                        <v-col cols="2">
                                            <BaseSelect :label="$t('organization')" v-model="mstData.TCO_ORG_PK" :lstData="cbo_Org" item-text="TEXT" item-value="PK" mandatory validate-on-blur :rules="validationRule.require" />
                                        </v-col>
                                        <v-col cols="1">
                                            <BaseInput :label="$t('vat_duedt_exp')" v-model="mstData.VAT_DUEDT_EXP" />
                                        </v-col>
                                        <v-col cols="1">
                                            <BaseDatePicker default :label="$t('vat_due_date')" v-model="mstData.VAT_DUE_DATE" @change="OnChange('OnVATDueDate')" />
                                        </v-col>
                                        <v-col cols="2">
                                            <BaseInput :label="$t('person')" v-model="mstData.BSUSER_NM" disabled />
                                        </v-col>
                                        <v-col cols="2">
                                            <BaseInput :label="$t('crt_by')" v-model="mstData.CRT_BY" />
                                        </v-col>
                                        <v-col cols="2">
                                            <BaseInput :label="$t('crt_dt')" v-model="mstData.CRT_DT" />
                                        </v-col>
                                        <v-col cols="2">
                                            <BaseInput :label="$t('mod_by')" v-model="mstData.MOD_BY" />
                                        </v-col>
                                        <v-col cols="2">
                                            <BaseInput :label="$t('mod_dt')" v-model="mstData.MOD_DT" />
                                        </v-col>
                                        <v-col cols="2">
                                            <BaseInput :label="$t('enclose')" v-model="mstData.TR_ENCLOSE" />
                                        </v-col>
                                    </v-row>
                                </span>
                            </v-col>
                        </v-row>
                    </v-card>
                </v-col>
            </v-row>
            <v-row dense>
                <v-col cols="2">
                    <v-btn-toggle dense mandatory :color="currentTheme" v-model="tabAp">
                        <v-btn value="tab_Control">{{ $t("control") }}</v-btn>
                        <v-btn value="tab_Item">{{ $t("item") }}</v-btn>
                    </v-btn-toggle>
                </v-col>
                <v-col cols="7">
                    <!-- <span v-show="tabAp == 'tab_Item'">
                        <div class="d-flex"> &nbsp;
                            <BaseCheckbox v-model="chkAllo" :label="$t('allocation_fee')" true-value="Y" false-value="N" /> &nbsp;
                            <BaseCheckbox v-model="chkImportTax" :label="$t('import_tax')" true-value="Y" false-value="N" /> &nbsp;
                            <BaseCheckbox v-model="chkExcise" :label="$t('excise_tax')" true-value="Y" false-value="N" /> &nbsp;
                            <BaseCheckbox v-model="chkEnvironment" :label="$t('environment_tax')" true-value="Y" false-value="N" /> &nbsp;
                            <BaseCheckbox v-model="chkVAT" :label="$t('vat_tax')" true-value="Y" false-value="N" /> &nbsp;
                            <BaseCheckbox v-model="chkPL" :label="$t('pl')" true-value="Y" false-value="N" />
                            &nbsp; &nbsp;&nbsp;
                            <BaseCheckbox v-model="chkCost" :label="$t('cost')" true-value="Y" false-value="N" /> &nbsp;
                            <BaseCheckbox v-model="chkGetStock" :label="$t('from_stock')" true-value="Y" false-value="N" />
                            <BaseSelect :label="$t('data_source')" v-model="lstGetData" :lstData="getDataList" item-text="NAME" item-value="CODE" />
                        </div>
                    </span> -->
                </v-col>
                <v-col cols="3">
                    <div class="d-flex">
                        <BaseButton icon_type="new" :btn_text="$t('addnew')" :disabled="isProcessing" @onclick="OnClick('DNEW')" />
                        <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btnStatus || isProcessing" @onclick="OnClick('DSAVE')" />
                        <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="(mstData.TR_STATUS != '1' && mstData.TR_STATUS != '3')|| isProcessing " @onclick="OnClick('DDELETE')" />
                    </div>
                </v-col>
            </v-row>
            <v-row dense>
                <v-col cols="12">
                    <v-row dense class="pl-1 pr-1" v-show="tabAp == 'tab_Item'">
                        <v-col cols="12">
                            <span v-show="tabAp == 'tab_Item'">
                                <div class="d-flex"> &nbsp;
                                    <v-row dense class="pl-1 pr-1">
                                        <v-col cols="1">
                                        </v-col>
                                        <v-col cols="1">
                                            <BaseCheckbox v-model="chkAllo" :label="$t('allocation_fee')" true-value="Y" false-value="N"   width="10%" /> &nbsp;&nbsp;&nbsp;
                                        </v-col>
                                        <v-col cols="1">
                                            <BaseCheckbox v-model="chkImportTax" :label="$t('import_tax')" true-value="Y" false-value="N" /> &nbsp;&nbsp;&nbsp;
                                        </v-col>
                                        <v-col cols="1">
                                            <BaseCheckbox v-model="chkExcise" :label="$t('excise_tax')" true-value="Y" false-value="N" /> &nbsp;&nbsp;&nbsp;
                                        </v-col>
                                        <v-col cols="1">
                                            <BaseCheckbox v-model="chkEnvironment" :label="$t('environment_tax')" true-value="Y" false-value="N" /> &nbsp;&nbsp;&nbsp;
                                        </v-col>
                                        <v-col cols="1">
                                            <BaseCheckbox v-model="chkVAT" :label="$t('vat_tax')" true-value="Y" false-value="N" /> &nbsp;&nbsp;&nbsp;
                                        </v-col>
                                        <v-col cols="1">
                                            <BaseCheckbox v-model="chkPL" :label="$t('pl')" true-value="Y" false-value="N" />&nbsp;&nbsp;&nbsp;
                                        </v-col>
                                        <v-col cols="1">
                                            <BaseCheckbox v-model="chkCost" :label="$t('cost')" true-value="Y" false-value="N" /> &nbsp;&nbsp;&nbsp;
                                        </v-col>
                                        <v-col cols="1">
                                            <BaseCheckbox v-model="chkGetStock" :label="$t('from_stock')" true-value="Y" false-value="N" />&nbsp;&nbsp;&nbsp;
                                        </v-col>
                                        <v-col cols="2">
                                            <BaseSelect :label="$t('data_source')" v-model="lstGetData" :lstData="getDataList" item-text="NAME" item-value="CODE" width="10%"/>&nbsp;&nbsp;&nbsp;
                                        </v-col>
                                        <v-col cols="1">
                                        </v-col>
                                    </v-row>
                                </div>
                            </span>
                        </v-col>
                        <v-col cols="3">
                            <BaseInput :label="$t('account_item')" v-model="txtACCFILL" @dblClick="OpenPopup('FILL_ACC')" readonly>
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="OnClick('FILL_ACC')">mdi-arrow-down-bold-circle</v-icon>
                                        </template>
                                    </v-tooltip>
                                </template>
                            </BaseInput>
                        </v-col>
                        <v-col cols="1">
                            <BaseInput :label="$t('trans_amt')" v-model="txt_TransAmt" number />
                        </v-col>
                        <v-col cols="1">
                            <BaseInput :label="$t('book_amt')" v-model="txt_BooksAmt" number />
                        </v-col>

                        <v-col cols="1" v-show="chkAllo=='Y'">
                            <BaseInput :label="$t('ex_rate')" v-model="mstData.EX_RATE" number @change="OnDivideAllocate" />
                        </v-col>
                        <v-col cols="1" v-show="chkAllo=='Y'">
                            <BaseInput :label="$t('allo_trans_amt')" v-model="txt_AlloTransAmt" number @change="OnDivideAllocate" />
                        </v-col>
                        <v-col cols="1" v-show="chkAllo=='Y'">
                            <BaseInput :label="$t('allo_books_amt')" v-model="txt_AlloBooksAmt" number @change="OnDivideAllocate" />
                        </v-col>

                        <v-col cols="1" v-show="chkImportTax=='Y'">
                            <BaseInput :label="$t('imp_trans_amt')" v-model="txt_ImpTransAmt" number />
                        </v-col>
                        <v-col cols="1" v-show="chkImportTax=='Y'">
                            <BaseInput :label="$t('imp_books_amt')" v-model="txt_ImpBooksAmt" number />
                        </v-col>

                        <v-col cols="1" v-show="chkExcise=='Y'">
                            <BaseInput :label="$t('ect_trans_amt')" v-model="txt_EctTransAmt" number />
                        </v-col>
                        <v-col cols="1" v-show="chkExcise=='Y'">
                            <BaseInput :label="$t('ect_books_amt')" v-model="txt_EctBooksAmt" number />
                        </v-col>

                        <v-col cols="1" v-show="chkEnvironment=='Y'">
                            <BaseInput :label="$t('env_trans_amt')" v-model="txt_EnvTransAmt" number />
                        </v-col>
                        <v-col cols="1" v-show="chkEnvironment=='Y'">
                            <BaseInput :label="$t('env_books_amt')" v-model="txt_EnvBooksAmt" number />
                        </v-col>

                        <v-col cols="1" v-show="chkVAT=='Y'">
                            <BaseInput :label="$t('vat_trans_amt')" v-model="txt_VatTransAmt" number />
                        </v-col>
                        <v-col cols="1" v-show="chkVAT=='Y'">
                            <BaseInput :label="$t('vat_books_amt')" v-model="txt_VatBooksAmt" number />
                        </v-col>

                    </v-row>
                    <v-row dense class="pl-1 pr-1">
                        <v-col cols="12" v-show="tabAp == 'tab_Control'">
                            <DataGridView ref="grdControl" :header="grdControlHeader" sel_procedure="AC_SEL_6050050_CONTROL_ITEM" upd_procedure="AC_UPD_6050050_CONTROL_ITEM" select_mode="Single" :update_paras="[
                                        'PK',
                                        'TAC_ABITEM_PK',
                                        'TAC_CRDA_PK',
                                        'ITEM',
                                        'ITEM_TABLE_PK',
                                        'TABLE_NM'
                                    ]" :filter_paras="[this.mstData.TAC_CRDA_PK]" :is_allow_paste="false" :max_height="limitHeight * 0.7" @cellDblClick="OnCellDblClickGridControl" />
                        </v-col>
                        <v-col cols="12" v-show="tabAp == 'tab_Item'" class="overflow-y-hidden overflow-x-hidden">
                            <DataGridView ref="grdItem" :header="grdItemHeader" @onCellPrepared="onCellPrepared" sel_procedure="AC_SEL_6050050_ITEM" upd_procedure="AC_UPD_6050050_ITEM" select_mode="Multiple" :update_paras="dParamUpd" :filter_paras="[this.mstData.TAC_CRDA_PK]" :is_allow_paste="false" :max_height="limitHeight * 0.5" @cellDblClick="OnCellDblClickGridItem" @setDataSource="onAfterLoadGridItem" />
                        </v-col>
                    </v-row>
                </v-col>
            </v-row>
        </v-col>
    </v-row>

    <cost-center-dialog ref="refPLCenter" :companyPK="mstData.TCO_COMPANY_PK" @returnData="callBackPLCenter"></cost-center-dialog>
    <!-- <warehouse-acc-dialog ref="warehouseDialog" @callBackData="callBackWH"></warehouse-acc-dialog> -->
    <partner-dialog ref="partnerDialog" @callBackData="callBackPartner" :AcntType="true"></partner-dialog>
    <confirm-dialog ref="refConfirmDialog" @onConfirm="onDlgConfirm"></confirm-dialog>
    <account-dialog ref="accountDialog" :multiSelectMode="multiSelectMode" @returnAccountInfo="callBackAccount"></account-dialog>
    <account-slip-dialog ref="accountSlipDialog" :seqArray="[]" :currentSeq="mstData.TAC_HGTRH_PK" />
    <dynamic-dialog ref="refDynamicDialog" :companyPK="mstData.TCO_COMPANY_PK" :header="dynamicHeader" :listLabel="tabAp=='tab_Item'?listLabel:'item_group'" :listData="tabAp =='tab_Item'?listData:[]" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" :multiSelectMode="multiSelectMode" @returnData="callBackDynamicDialog"></dynamic-dialog>
    <warehouse-acc-dialog ref="warehouseDialog" :companyPK="mstData.TCO_COMPANY_PK" :multiSelectMode="false" @callBackData="callBackWH"></warehouse-acc-dialog>
    <get-apother-dialog ref="refGetAPOtherDialog" :vendorPK="this.mstData.VENDOR_PK" :vendorNM="this.mstData.VENDOR_NM" @callBackData="callBackDynamicDialog"></get-apother-dialog>
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
import moment from "moment";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
        DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
        CostCenterDialog: () => import("@/components/dialog/CostCenterDialog"),
        accountDialog: () => import("@/components/dialog/AccountDialog"),
        partnerDialog: () => import("@/components/dialog/PartnerDialog"),
        WarehouseAccDialog: () => import("@/components/dialog/WarehouseAccDialog"),
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
        'get-apother-dialog': () => import("@/components/dialog/GetAPOther"),
    },
    /*############### data ##########################*/
    data: () =>
        ({
            /*========dinamic dialog===========*/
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
            /*=================================*/
            _actionClick: "",
            _actionPopup: "",
            showLeft: true,
            leftCols: 3,
            btnIconType: "skip_prev",
            btnStatus: false,
            myIcon: "down",
            showContract: false,
            /*========== Left Control ========*/
            sel_Company: "",
            cbo_Company: [],
            sel_SearchBizPlace: "",
            cbo_SearchBizPlace: [],
            txt_Seq: "",
            dt_FromDate: "",
            dt_ToDate: "",
            txt_DeclareNo: "",
            txt_Vender: "",
            txt_VoucherNo: "",
            sel_Status: "1",
            cbo_Status: [],
            txt_InvoiceNo: "",
            /*========== Right Control ========*/
            lst_InitForm: {},
            cbo_Org: [],
            cbo_BooksCcy: [],
            sel_BookCcy: "VND",
            cbo_TransCcy: [],
            cbo_VatCcy: [],
            sel_VatCcy: "VND",
            cbo_BizPlace: [],
            cbo_Uom: [],
            cbo_Voucher: [],
            cbo_ApTax: [],
            mstParas: [],
            mstUpdParas: [],
            mstData: {},
            chkAuto: 'N',
            precision: 0,
            txt_BookCcy: "VND",
            cbo_ExRate: [],
            tabAp: "tab_Control",
            sel_GridControl: {},
            sel_GridItem: {},
            chkGetStock: "N",
            chkCost: "N",
            selectedReportType: "",
            reportTypeList: [],

            dParamUpd: [],

            txtFillACC: "",
            txtFillACCNM: "",
            txtFillACCPK: "",
            txtACCFILL: "",

            txt_FillImportAcc: "",
            txt_FillImportAccCD: "",
            txt_FillImportAccNM: "",
            txt_FillImportAccPK: "",

            txt_FillVatAcc: '',
            txt_FillVatAccCD: '',
            txt_FillVatAccNM: '',
            txt_FillVatAccPK: '',

            txt_FillPL: '',
            txt_FillPLCD: '',
            txt_FillPLNM: '',
            txt_FillPLPK: '',

            txt_TransAmt: 0,
            txt_BooksAmt: 0,
            txt_AlloTransAmt: 0,
            txt_AlloBooksAmt: 0,
            txt_ImpTransAmt: 0,
            txt_ImpBooksAmt: 0,
            txt_EctTransAmt: 0,
            txt_EctBooksAmt: 0,
            txt_EnvTransAmt: 0,
            txt_EnvBooksAmt: 0,
            txt_VatTransAmt: 0,
            txt_VatBooksAmt: 0,

            chkAllo: "N",
            chkImportTax: "N",
            chkExcise: "N",
            chkEnvironment: "N",
            chkVAT: "N",
            chkPL: "N",
            scrollInvoked: 0,

            leftclick: true,
            btnReportIco: "excel",
            btnReportNM: "excel",
            getDataList: [],
            lstGetData: 'ED',
            PLMaterShow:false,

        }),
    /*############### created #######################*/
    created() {
        this.BodyInit();
    },
    /*############### watch ######################*/
    watch: {
        selectedReportType(val) {
            if (val) {
                const reportInfo = this.reportTypeList.find(x => x.CODE == this.selectedReportType);
                let reportType = (reportInfo.VAL8 == '' || reportInfo.VAL8 == 'null' || reportInfo.VAL8 == null ? '.xlsx' : reportInfo.VAL8); // report type
                this.btnReportIco = reportType == '.pdf' ? 'pdf' : 'excel';
                this.btnReportNM = reportType == '.pdf' ? this.$t('pdf') : this.$t('excel');
            }
        },
        tabAp(val) {
            if (val == "tab_Control") {
                if (Number(this.mstData.TAC_CRDA_PK) > 0) {
                    this.$refs.grdControl.loadData();
                }
            }
            if (val == "tab_Item") {

            }
        },
        sel_Company(val) {
            if (val) {
                this.getCommonCode("SEARCH_BIZPLACE");
            }
        },
        "mstData.TR_STATUS"(val) {
            if (val == "0" || val == "2" || val == "3") {
                this.btnStatus = true;
            } else {
                this.btnStatus = false;
            }
        },
        "mstData.TCO_COMPANY_PK"(val) {
            if (val) {
                this.getCommonCode("BIZPLACE");
                this.getCommonCode("VOUCHER", 'data');
            }
        },
        "mstData.AUTO_YN"(val) {
            if (val == "Y") {
                if (this.mstData.TR_STATUS == "N") {
                    this.mstData.VOUCHERNO = "";
                }
            }
        },
        "chkCost"(val) {
            const data  = this.$refs.grdItem.getDataSource();
                    data.forEach(e => {
                        e._rowstatus = 'u',
                        e.AP_COST_YN = val;
                       // e.;
                    
                    });
        },
        async "mstData.TR_CCY"(val) {
            if (val && this.mstData.TCO_COMPANY_PK > 0) {
                if (this.leftclick == false) {
                    this.mstData.TR_RATE = await this._getExchangeRate(
                        this.mstData.TR_DATE,
                        this.mstData.TCO_COMPANY_PK,
                        this.mstData.TR_CCY
                    );
                    this.mstData.TR_RATE_TAX = this.mstData.TR_RATE;
                }
            }
        },
        async "mstData.TR_RATE"(val) {
            
            console.log(val);    
            if (val && this.mstData.TCO_COMPANY_PK > 0) {

                if (this.leftclick == false) {
                    // console.log('vng-154-dvg^_^: > file: 6050050.vue > line 720 > this.TR_RATE', this.leftclick);
                    const data  = this.$refs.grdItem.getDataSource();
                    data.forEach(e => {
                        e._rowstatus = 'u';
                    console.log('vng-154-dvg^_^: > file: 6050050.vue > line 740 > this.$refs.grdItem.getDataSource > e', e);
                        this.OnEditDtl(e, e.AP_TRFAMT, e, 'AP_TRFAMT');
                    });
                }
            }
        },
        async "mstData.TR_RATE_TAX"(val) {

            if (val && this.mstData.TCO_COMPANY_PK > 0) {
                if (this.leftclick == false) {
                    this.$refs.grdItem.getDataSource().forEach(e => {

                        this.OnEditDtl(e, e.IMP_FAMT, e, 'TAX_NET_VALUE');
                        this.OnEditDtl_Imp(e, e.IMP_FAMT, e, 'IMP_FAMT');
                        this.OnEditDtl_Imp(e, e.IMP_TAX, e, 'IMP_TAX');
                        this.OnEditDtl_Exc(e, e.EXC_FAMT, e, 'EXC_FAMT');
                        this.OnEditDtl_EnvTax(e, e.ENVIRONMENT_TAX_FAMT, e, 'ENVIRONMENT_TAX_FAMT');
                        this.OnEditDtl_VAT(e, e.IMPVAT_FAMT, e, 'IMPVAT_FAMT');
                        
                    });
                }
            }
        },
        async "mstData.AP_TAX"(val) {
            if (val && this.mstData.TCO_COMPANY_PK > 0) {
                if (this.leftclick == false) {
                    if( val != '01' && val != 'NO' && val != 'NO VAT'){
                        this.$refs.grdItem.getDataSource().forEach(e => {
                            e._rowstatus = 'u';
                            this.OnEditDtl_VAT(e, val, e, 'VAT_TAX');
                    
                        });
                    }
                    
                }
            }
        },
        async "mstData.TR_DATE"(val) {
            if (val && this.mstData.TCO_COMPANY_PK > 0) {
                this.cbo_ExRate = await this._getExChangRateList(this.mstData.TCO_COMPANY_PK, this.mstData.TR_DATE);
                // console.log('vng-154-dvg^_^: > file: 6050050.vue > line 700 > this.leftclick', this.leftclick);
                if (this.leftclick == false) {
                    this.mstData.TR_RATE = await this._getExchangeRate(
                        this.mstData.TR_DATE,
                        this.mstData.TCO_COMPANY_PK,
                        this.mstData.TR_CCY
                    );
                    this.OnChange("RATE")
                }
            }
        },
        async "mstData.MAT_DUEDT_EXP"(val) {
            if (val) {
                this.mstData.MAT_DUE_DATE  = moment(this.mstData.TAKEIN_DATE).add(this.mstData.MAT_DUEDT_EXP, 'days').format("YYYYMMDD");
            }
        },
        async "mstData.MAT_DUE_DATE"(val) {
            if (val) {
                this.mstData.MAT_DUEDT_EXP = this._getDiffBetweenDateTime(this.mstData.TAKEIN_DATE, val);
            }
        }
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        grdHeaderLeft() {
            self = this;
            return self.CreateGridLeftHeader();
        },
        grdControlHeader() {
            self = this;
            return self.CreateGridControlHeader();
        },
        grdItemHeader() {
            self = this;
            return self.CreateGridItemHeader();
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
        scroll_height() {
            return this.limitHeight - 200;
        },
    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
    },
    /*############### methods #######################*/
    methods: {
        onScroll() {
            this.scrollInvoked++;
        },
        async BodyInit() {

            this.getCommonCode("COMPANY");
            this._initObject(this.mstParas, '');
            this.getCommonCode("STATUS");
            this.getCommonCode("VOUCHER");
            this.getCommonCode("INIT_FORM");
            this.getCommonCode("TRANS_CCY");
            this.getCommonCode("BOOK_CCY");
            this.getCommonCode("AP_TAX");
            this.getCommonCode("VAT_CCY");
            this.getCommonCode("UOM");
            this.getCommonCode("DATA_SOURCE");

            setTimeout(() => {
                this.getCommonCode("ITEM_GROUP");
                this.getCommonCode("ORG");
                this.initPara();
                this.initMasterData();
                this.getCommonCode("EX_RATE_DATE");
            }, 3000);
            const result_report = await this._getCommonCode('ACJS0030', '');
            this.reportTypeList = result_report;
            this.reportTypeList.forEach((e) => {
                if (e.DEF_YN == "Y") {
                    this.selectedReportType = e.CODE;
                }
            });

        },
        /*==================================================get control ==================================================*/
        async getCommonCode(obj, type = '') {
            var Param = [],
                dso = {};
            switch (obj) {
                case "DATA_SOURCE":
                    Param = 'EACAB007';
                    break;
                case "COMPANY":
                    this.cbo_Company = await this._getCompanyByUser(this.user.PK);
                    this.sel_Company = this.cbo_Company[0].PK;
                    break;
                case "SEARCH_BIZPLACE":
                    dso = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE_V2',
                        para: [this.sel_Company, this.user.PK]
                    };
                    break;
                case "BIZPLACE":
                    dso = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE_V3',
                        para: [this.mstData.TCO_COMPANY_PK, this.user.PK]
                    };
                    break;
                case "VOUCHER":
                    dso = {
                        type: 'list',
                        selpro: 'AC_SEL_VOUCHER_TYPE',
                        para: [type == '' ? this.sel_Company : this.mstData.TCO_COMPANY_PK, "ACBG0130", "AP"]
                    };
                case "STATUS":
                    Param = 'ACBG0010';
                    break;
                case "AUTO_VOUCHER":
                    Param = 'EACAB004';
                    break;
                case "INIT_FORM":
                    dso = {
                        type: 'list',
                        selpro: 'AC_SEL_6050050_INITPARA',
                        para: [this.sel_Company, "EACAB011", "60040020"]
                    };
                    break;
                case "TRANS_CCY":
                    Param = "ACAB0110";
                    break;
                case "BOOK_CCY":
                    Param = "ACBG0040";
                    break;
                case "AP_TAX":
                    Param = "ACCR0110"; //ACCR0110 APVATRATE
                    break;
                case "VAT_CCY":
                    Param = "EACAB038";
                    break;
                case "ORG":
                    this.cbo_Org = await this._getOrg(this.sel_Company);
                    break;
                case "EX_RATE_DATE":
                    this.cbo_ExRate = await this._getExChangRateList(this.sel_Company, this.mstData.TR_DATE);
                    // console.log('vng-154-dvg^_^: > file: 6050050.vue > line 846 > getCommonCode >  this.cbo_ExRate',  this.cbo_ExRate);
                    //this.OnChange("RATE")
                    break;
                case "UOM":
                    dso = {
                        type: 'list',
                        selpro: 'LG_LST_UOM',
                        para: [this.sel_Company]
                    };
                    break;
                case "ITEM_GROUP":
                    dso = {
                        type: 'list',
                        selpro: 'LG_SEL_ITEMGROUP_LIST',
                        para: [this.sel_Company]
                    };
                    break;
                
            }
            const result = (obj == 'COMPANY' || obj == 'ORG' || obj == 'EX_RATE_DATE') ? [] : (obj == 'ITEM_GROUP' || obj == 'UOM' || obj == 'SEARCH_BIZPLACE' || obj == 'BIZPLACE' || obj == 'VOUCHER' || obj == 'INIT_FORM') ?
                await this._dsoCall(dso, "select", false) : await this._getCommonCode(Param, this.sel_Company);
            if (result.length > 0) {
                switch (obj) {
                    case "COMPANY":

                        break;
                    case "SEARCH_BIZPLACE":
                        this.cbo_SearchBizPlace = result;
                        break;
                    case "BIZPLACE":
                        this.cbo_BizPlace = result;
                        break;
                    case "STATUS":
                        this.cbo_Status = result;
                        this.sel_Status = '1';
                        break;
                    case "AUTO_VOUCHER":
                        result.forEach(e => {
                            if (e.DEF_YN == 'Y') {
                                this.chkAuto = e.CODE;
                                this.mstData.AUTO_YN = this.chkAuto;
                            }
                        });
                        break;
                    case "VOUCHER":
                        this.cbo_Voucher = result;
                        break;
                    case "INIT_FORM":
                        this.lst_InitForm = result[0];
                        this.mstData.AC_AP_PK = this.lst_InitForm ? this.lst_InitForm.TAC_ABACCTCODE_PK : '';
                        this.mstData.AC_AP_CDNM = this.lst_InitForm ? this.lst_InitForm.AC_CD + " - " + this.lst_InitForm.AC_NM : '';
                        this.mstData.DESCRIPTION = '';
                        this.mstData.DESCRIPTION_LOCAL = '';
                        this.mstData.TR_TYPE_PK = this.lst_InitForm ? this.lst_InitForm.PK : '';
                        this.mstData.TR_TYPE_NM = this.lst_InitForm ? this.lst_InitForm.TR_TYPE + " - " + this.lst_InitForm.TR_TPNM : '';
                        break;
                    case "TRANS_CCY":
                        this.cbo_TransCcy = result;
                        break;
                    case "BOOK_CCY":
                        this.cbo_BooksCcy = result;
                        result.forEach((e) => {
                            if (e.DEF_YN == "Y") {
                                this.txt_BookCcy = e.CODE;
                                this.precision = e.VAL3;
                            }
                        });
                        break;
                    case "AP_TAX":
                        this.cbo_ApTax = result;
                        break;
                    case "VAT_CCY":
                        this.cbo_VatCcy = result;
                        break;
                    case "UOM":
                        this.cbo_Uom = result;
                        break;
                    case "ITEM_GROUP":
                        this.listData = result;
                        break;
                    case "DATA_SOURCE":
                        this.getDataList = result;
                        this.lstGetData = 'ED';
                    break;    
                }
            }
        },
        /*================================================================================================================*/
        async OnClick(obj) {
            this._actionClick = obj;
            switch (obj) {
                case "SEARCH_LEFT":
                    this.$refs.grdDataLeft.loadData();
                    break;
                case "RIGHT_DATA":
                    const dso_tac_crda = {
                        type: "control",
                        selpro: "AC_SEL_6050050_MASTER_NOCACHE",
                        para: [this.mstData.TAC_CRDA_PK, this.mstData.TAC_HGTRH_PK],
                    };
                    const resultData = await this._dsoCall(dso_tac_crda, "select", false);
                    if (resultData) {
                        this.mstData = resultData;
                        this.$refs.grdControl.loadData();
                        this.$refs.grdItem.loadData();
                        // console.log('vng-154-dvg^_^: > file: 6050050.vue > line 943 > OnClick > this.leftclick', this.leftclick);
                    }

                    break;
                case "MNEW":
                    this.initMasterData();
                    break;
                case "MPRINT":
                    this.OnPrint();
                    break;
                case "MSAVE":

                    if (this.mstData.AUTO_YN == "N" && this.mstData.VOUCHERNO == '') {
                        return this.showNotification("danger", this.$t("please_input_voucher_no"), "", 1000);
                    }
                    if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                        return this.showNotification("warning", this.$t("slip_was_confirmed_or_approved_cannot_change"), "", 1000);
                    }
                    if (this.mstData._rowstatus != "i" && this.mstData._rowstatus != "d") {
                        this.mstData._rowstatus = "u";
                    }
                    console.log(this.$refs.grdItem.getDataSource());
                    var _rowstatus = this.mstData._rowstatus;
                    const dso_msave = {
                        type: "control",
                        selpro: "AC_SEL_6050050_MASTER_SAVE_NC",
                        updpro: "AC_UPD_6050050_MASTER",
                        para: [this.mstData.TAC_CRDA_PK, this.mstData.TAC_HGTRH_PK],
                        elname: this.mstUpdParas,
                        data: this.mstData,
                    };
                    let result_msave = await this._dsoCall(dso_msave, "update", false);
                    if (result_msave) {
                        this.mstData = result_msave;
                        if (_rowstatus != 'u') {
                            this.$refs.grdDataLeft.loadData();
                        }
                        if (this.tabAp == "tab_Control" && this.$refs.grdControl) {
                            this.$refs.grdControl.saveData();
                        } else if (this.tabAp == "tab_Item" && this.$refs.grdItem) {
                            var flag = true;
                            this.$refs.grdItem.getDataSource().forEach(e => {
                                if (flag == true && (e.TAC_ABACCTCODE_PK == '' || e.TAC_ABACCTCODE_PK == 'null' || e.TAC_ABACCTCODE_PK == null || e.TAC_ABACCTCODE_PK == undefined)) {
                                    flag = false;
                                    this.showNotification('warning', this.$t('alert'), this.$t('please_input_account_detail'));
                                }
                                else if (flag == true && (e.TAC_ABACCTCODE_PK !== '' || e.TAC_ABACCTCODE_PK !== 'null' || e.TAC_ABACCTCODE_PK !== null || e.TAC_ABACCTCODE_PK !== undefined)) {
                                  this.$refs.grdItem.saveData();
                                }
                            });
                            if (flag == true) {
                                this.$refs.grdItem.saveData();
                            }
                        }
                        // if (this.mstData.TAC_CRDA_PK > 0  ) {
                        //     this.$refs.grdControl.loadData();
                        //     this.$refs.grdItem.loadData();
                        // }
                    }
                    break;
                case "MDELETE":
                    if (this.mstData.TR_STATUS == "0") {
                        return this.showNotification("warning", this.$t("cannot_delete_ap"), "", 1000);
                    }
                    if (!this.mstData.TAC_CRDA_PK) {
                        return this.showNotification('danger', this.$t('alert'), this.$t('please_choose_a_ap'))
                    }
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_delete_ap"));
                    break;
                case "MCONFIRM":

                    if (!this.mstData.TAC_CRDA_PK) {
                        return this.showNotification("warning", this.$t("please_save_data_firstly"), "", 1000);
                    }
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_confirm"));
                    break;
                case "MCANCEL":

                    if (!this.mstData.TAC_CRDA_PK) {
                        return this.showNotification("warning", this.$t("please_save_data_firstly"), "", 1000);
                    }
                    if (this.mstData.TR_STATUS == "0") {
                        return this.showNotification("warning", this.$t("cannot_cancel"), "", 1000);
                    }
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_cancel"));
                    break;
                case "MCOPY":

                    if (!this.mstData.TAC_CRDA_PK) {
                        return this.showNotification("warning", this.$t("please_save_data_firstly"), "", 1000);
                    }
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_copy"));
                    break;
                case "MREPLICATE":
                    if (!this.mstData.TAC_CRDA_PK) {
                        return this.showNotification("warning", this.$t("please_save_data_firstly"), "", 1000);
                    }
                    this._actionClick = 'MREPLICATE';
                    this.onDlgConfirm('');
                    break;
                case "DNEW":
                    if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                        return this.showNotification("warning", this.$t("cannot_modify_this_slip"), "", 1000);
                    }
                    if (this.mstData.TR_STATUS == "N") {
                        this.OnClick('MSAVE');
                    }
                    if (this.tabAp == "tab_Control") {
                        this.dialogTitle = this.$t("control_item");
                        this.codeLabel = this.$t("item_name");
                        this.nameLabel = this.$t("item_name_local");
                        this.dynamicHeader = this.BuildDynamicHeader("TAC_ABITEM");
                        this.procedure = "AC_SEL_6050050_CTL_ITEM_POPUP";
                        this.moreParas = null;
                        this.autoSearch = true;
                        this.multiSelectMode = true;
                        this.$refs.refDynamicDialog.dialogIsShow = true;
                    } else if (this.tabAp == "tab_Item") {
                        if (this.chkGetStock === "N" && this.chkCost === "N") {
                            if (this.lstGetData === "ED") {
                                // this.$refs.grdItem.addRowStruct({
                                //     PK: "",
                                //     ITEM_CODE: '',
                                //     ITEM_NAME: '',
                                //     TCO_ITEM_PK: '',
                                //     DESCRIPTION: this.mstData.DESCRIPTION, //e.REMARK,
                                //     DESCRIPTION_LOCAL: this.mstData.DESCRIPTION_LOCAL, //e.REMARK2,
                                //     AC_CD: '',
                                //     AC_NM: '',
                                //     TAC_ABACCTCODE_PK: '',
                                //     VAT_AC_CD: '',
                                //     VAT_AC_NM: '',
                                //     TR_VAT_AMT: 0,
                                //     BK_VAT_AMT: 0,
                                //     TAC_ABACCTCODE_PK_VAT: '',
                                //     TAC_CRDA_PK: this.mstData.PK,
                                //     VAT_RATE: this.mstData.AP_TAX,
                                //     AP_COST_YN: "N",
                                //     UOM: '',
                                //     UNIT_PRICE: '',
                                //     ACTUAL_QTY: '',
                                //     INVOICE_QTY: '',
                                //     DIFF_QTY: '',
                                //     TR_NET_AMT: '',
                                //     BK_NET_AMT: '',
                                //     TAC_ABPL_PK: '',
                                //     ORDER_NO: '',
                                //     PL_CD: '',
                                //     PL_NM: '',
                                //     TIN_WAREHOUSE_PK: '',
                                //     WAREHOUSE: '',
                                //     TAC_CRDAD_OTHER_PK: ''

                                // }, 0);
                                var cnt = this.$refs.grdItem.getDataSource().length;
                                cnt = cnt + 1;
                                this.$refs.grdItem.addRowStruct({
                                    // TCO_ITEM_PK: e.PK,
                                    // ITEM_CODE: e.ITEM_CODE,
                                    // ITEM_NAME: e.ITEM_NAME,
                                    // AP_UNIT: e.UOM,
                                    REMARK: this.mstData.DESCRIPTION,
                                    REMARK2: this.mstData.DESCRIPTION_LOCAL,
                                    TAC_CRDA_PK: this.mstData.TAC_CRDA_PK,
                                    VAT_RATE: this.mstData.AP_TAX,
                                    AP_COST_YN: this.chkCost,
                                    SEQ_ITEM: cnt
                                });
                            } else if (this.lstGetData == "OAP") {
                                this.autoSearch = true;
                                this.multiSelectMode = true;
                                this.$refs.refGetAPOtherDialog.dialogIsShow = true;
                            }  
                        } 
                        else {
                             
                            // this.dialogTitle = this.$t("control_item");
                            // this.codeLabel = this.$t("item_name");
                            // this.nameLabel = this.$t("item_name_local");
                            // this.dynamicHeader = this.BuildDynamicHeader("TAC_ABITEM");
                            // this.procedure = "AC_SEL_6050050_CTL_ITEM_POPUP";
                            // this.moreParas = null;
                            // this.autoSearch = true;
                            // this.multiSelectMode = true;
                            // this.$refs.refDynamicDialog.dialogIsShow = true;
                            this.dialogTitle = this.$t("item_code");
                            this.listLabel = this.$t("item_group");
                            this.codeLabel = this.$t("item_code");
                            this.nameLabel = this.$t("item_name");
                            this.dynamicHeader = this.BuildDynamicHeader("TLG_IT_ITEM");
                            this.procedure = "LG_SEL_ITEM_DYNAMIC_DLG";
                            this.moreParas = null;
                            this.autoSearch = true;
                            this.multiSelectMode = true;
                            this.$refs.refDynamicDialog.dialogIsShow = true;
                            console.log('this.lstGetData : '+this.lstGetData) ;  
                        }
                    }
                    break;
                case "DSAVE":
                    if (this.mstData.TR_STATUS == "N") {
                        this.OnClick('MSAVE');
                    }
                    if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                        return this.showNotification("warning", this.$t("cannot_modify_this_slip"), "", 1000);
                    }

                    var flag = true;
                    this.$refs.grdItem.getDataSource().forEach(e => {
                        if (flag == true && (e.TAC_ABACCTCODE_PK == '' || e.TAC_ABACCTCODE_PK == 'null' || e.TAC_ABACCTCODE_PK == null || e.TAC_ABACCTCODE_PK == undefined)) {
                            flag = false;
                            this.showNotification('warning', this.$t('alert'), this.$t('please_input_account_detail'));
                        }
                    });
                    if (flag == true) {
                        this.$refs.grdItem.saveData();
                    }

                    break;
                case "DDELETE":
                    if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                        return this.showNotification("warning", this.$t("cannot_modify_this_slip"), "", 1000);
                    }
                    if (this.tabAp == "tab_Control") {
                        this.$refs.grdControl.deleteRows();
                    } else if (this.tabAp == "tab_Item") {
                        this.$refs.grdItem.deleteRows();
                    }
                    this.OnClick('MSAVE');
                    break;

                case "FILL_ACC":
                    this.$refs.grdItem.setValueColumnIfNull("TAC_ABACCTCODE_PK", this.txtFillACCPK)
                    this.$refs.grdItem.setValueColumnIfNull("AC_CD", this.txtFillACC)
                    this.$refs.grdItem.setValueColumnIfNull("AC_NM", this.txtFillACCNM)

                    this.$refs.grdItem.setCellSelected("TAC_ABACCTCODE_PK", this.txtFillACCPK)
                    this.$refs.grdItem.setCellSelected("AC_CD", this.txtFillACC)
                    this.$refs.grdItem.setCellSelected("AC_NM", this.txtFillACCNM)

                    break;
                case "FILL_IMPACC":

                    this.$refs.grdItem.setValueColumnIfNull("TAC_ABACCTCODE_PK_IMP", this.txt_FillImportAccPK)
                    this.$refs.grdItem.setValueColumnIfNull("AC_CD_IMP", this.txt_FillImportAccCD)
                    this.$refs.grdItem.setValueColumnIfNull("AC_NM_IMP", this.txt_FillImportAccNM)

                    this.$refs.grdItem.setCellSelected("TAC_ABACCTCODE_PK_IMP", this.txt_FillImportAccPK)
                    this.$refs.grdItem.setCellSelected("AC_CD_IMP", this.txt_FillImportAccCD)
                    this.$refs.grdItem.setCellSelected("AC_NM_IMP", this.txt_FillImportAccNM)

                    break;
                case "FILL_VATACC":

                    this.$refs.grdItem.setValueColumnIfNull("TAC_ABACCTCODE_PK_VAT", this.txt_FillVatAccPK)
                    this.$refs.grdItem.setValueColumnIfNull("VAT_AC_CD", this.txt_FillVatAccCD)
                    this.$refs.grdItem.setValueColumnIfNull("VAT_AC_NM", this.txt_FillVatAccNM)

                    this.$refs.grdItem.setCellSelected("TAC_ABACCTCODE_PK_VAT", this.txt_FillVatAccPK)
                    this.$refs.grdItem.setCellSelected("VAT_AC_CD", this.txt_FillVatAccCD)
                    this.$refs.grdItem.setCellSelected("VAT_AC_NM", this.txt_FillVatAccNM)
                    break;
                case "FILL_PL":
                    this.$refs.grdItem.setValueColumnIfNull("PL_CD", this.txt_FillPLCD);
                    this.$refs.grdItem.setValueColumnIfNull("PL_NM", this.txt_FillPLNM);
                    this.$refs.grdItem.setValueColumnIfNull("TAC_ABPL_PK", this.txt_FillPLPK);

                    this.$refs.grdItem.setCellSelected("PL_CD", this.txt_FillPLCD);
                    this.$refs.grdItem.setCellSelected("PL_NM", this.txt_FillPLNM);
                    this.$refs.grdItem.setCellSelected("TAC_ABPL_PK", this.txt_FillPLPK);
                    break;
            }
        },
        async onDlgConfirm(p_item) {
            switch (this._actionClick) {
                case "MDELETE":

                    this.mstData._rowstatus = "d";
                    const dso_mdelete = {
                        type: "control",
                        selpro: "AC_SEL_6050050_MASTER_NOCACHE",
                        updpro: "AC_UPD_6050050_MASTER",
                        para1: [this.mstData.TAC_CRDA_PK, this.mstData.TAC_HGTRH_PK],
                        elname: this.mstUpdParas,
                        data: this.mstData,
                    };
                    let result_mdelete = await this._dsoCall(dso_mdelete, "update", false);
                    if (result_mdelete) {
                        this.initMasterData();
                        this.OnClick('SEARCH_LEFT');
                        this.$refs.grdControl.loadData();
                        this.$refs.grdItem.loadData();
                    }
                    break;
                case "MCONFIRM":
                    const dso_mconfirm = {
                        type: "process",
                        updpro: "AC_PRO_6050050_CONFIRM",
                        para: [this.mstData.TAC_CRDA_PK, "DO"],
                    };
                    const result_mconfirm = await this._dsoCall(dso_mconfirm, "process", false);
                    if (result_mconfirm) {
                        this.OnClick('SEARCH_LEFT');
                        this.OnClick('RIGHT_DATA');
                    }
                    break;
                case "MCANCEL":
                    const dso_mcancel = {
                        type: "process",
                        updpro: "AC_PRO_6050050_CANCEL",
                        para: [this.mstData.TAC_CRDA_PK, this.mstData.TCO_COMPANY_PK, "1", this.user.PK, p_item],
                    };
                    const result_mcancel = await this._dsoCall(dso_mcancel, "process", false);
                    if (result_mcancel) {
                        this.OnClick('SEARCH_LEFT');
                        this.OnClick('RIGHT_DATA');
                    }
                    break;
                case "MCOPY":
                    const dso_mcopy = {
                        type: "process",
                        updpro: "AC_SEL_6050050_COPY_MASTER",
                        para: [this.mstData.TAC_CRDA_PK],
                    };
                    const result_mcopy = await this._dsoCall(dso_mcopy, "process", false);
                    if (result_mcopy) {
                        this.mstData.TAC_CRDA_PK = result_mcopy[0].PK;
                        this.mstData.TAC_HGTRH_PK = '';
                        this.sel_Status = '1'
                        this.OnClick('SEARCH_LEFT');
                        this.OnClick('RIGHT_DATA');
                    }
                    break;
                case "MREPLICATE":
                    const dso_mcreplicate = {
                        type: "process",
                        updpro: "AC_SEL_6050050_REPLICATE",
                        para: [this.mstData.TAC_CRDA_PK,this.mstData.TCO_COMPANY_PK, "1"],
                    };
                    const result_mcreplicate = await this._dsoCall(dso_mcreplicate, "process", false);
                    if (result_mcreplicate) {
                        this.mstData.TAC_CRDA_PK = result_mcreplicate[0].PK;
                        this.mstData.TAC_HGTRH_PK = '';
                        this.sel_Status = '1'
                        this.OnClick('SEARCH_LEFT');
                        this.OnClick('RIGHT_DATA');
                    }
                    break;
            }
        },
        OpenPopup(obj) {
            this._actionPopup = obj;
            switch (obj) {
                case "GRID_ITEM":
                case "AC_AP_CDNM":
                case "FILL_ACC":
                case "AC_CDNM_SHIP":
                case "FILL_IMPACC":
                case "FILL_VATACC":
                    if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                        return this.showNotification("warning", this.$t("cannot_modify_this_slip"), "", 1000);
                    }
                    this.multiSelectMode = false;
                    this.$refs.accountDialog.dialogIsShow = true;
                    break;
                case "VENDER":
                case "BUSPARTNER_CDNM":
                case "AP_CDNM":
                case "DELI_CDNM":
                case "PAID_CDNM":
                case "VAT_CUSTOM_CDNM":
                case "SHIP_BY":
                    if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N" && this._actionPopup != "VENDER") {
                        return this.showNotification("warning", this.$t("cannot_modify_this_slip"), "", 1000);
                    }
                    this.$refs.partnerDialog.dialogIsShow = true;
                    break;
                case "FILL_PL":
                    if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N" && this._actionPopup != "VENDER") {
                        return this.showNotification("warning", this.$t("cannot_modify_this_slip"), "", 1000);
                    }
                    this.PLMaterShow=true;
                    this.$refs.refPLCenter.dialogIsShow = true;
                    break;
            }
        },
        getExchangeRate(p_ccy) {
            //CCY, TTB_RATE, TTS_RATE, TTM_RATE, TTMP_RATE 
            for (var i = 0; i < this.cbo_ExRate.length; i++) {
                if (this.cbo_ExRate[i].CCY == p_ccy) {
                    // console.log('vng-154-dvg^_^: > file: 6050050.vue > line 1255 > getExchangeRate > e.CCY', this.cbo_ExRate[i]);
                    return this.cbo_ExRate[i];
                }
            }
            return {
                CCY: p_ccy,
                TTB_RATE: 1,
                TTS_RATE: 1,
                TTM_RATE: 1,
                TTMP_RATE: 1
            }
        },
        async OnChange(obj) {
            if (this.leftclick == false) {
                switch (obj) {
                    case "RATE":
                        const resultVT = this.getExchangeRate(this.sel_VatCcy);
                        const resultBK = this.getExchangeRate(this.sel_BookCcy);
                        this.mstData.TR_RATE_TAX = resultBK.TTM_RATE;
                        this.mstData.BK_RATE = resultBK.TTM_RATE;
                        this.mstData.TAX_EX_RATE = resultVT.TTM_RATE;

                        break;
                    case "TR_CCY":
                        //this.mstData.TR_RATE_TAX = this.getExchangeRate(this.sel_BookCcy).TTM_RATE;
                        this.mstData.TR_RATE_TAX = this.getExchangeRate(this.mstData.TR_CCY).TTM_RATE;
                        // console.log('vng-154-dvg^_^: > file: 6050050.vue > line 1279 > OnChange > this.getExchangeRate(this.sel_BookCcy)', this.getExchangeRate(this.sel_BookCcy));
                        this.mstData.TR_RATE = this.getExchangeRate(this.mstData.TR_CCY).TTM_RATE;
                        // console.log('vng-154-dvg^_^: > file: 6050050.vue > line 1280 > OnChange >  this.getExchangeRate(this.mstData.TR_CCY)', this.getExchangeRate(this.mstData.TR_CCY));

                        break;
                }
            }
        },
        callBackAccount(item) {
            switch (this._actionPopup) {
                case 'FILL_VATACC':
                    this.txt_FillVatAccCD = item.AC_CD;
                    this.txt_FillVatAccNM = item.AC_NM;
                    this.txt_FillVatAccPK = item.PK;
                    this.txt_FillVatAcc = item.AC_CD + ' - ' + item.AC_NM;
                    break;
                case 'FILL_IMPACC':
                    this.txt_FillImportAccCD = item.AC_CD;
                    this.txt_FillImportAccNM = item.AC_NM;
                    this.txt_FillImportAccPK = item.PK;
                    this.txt_FillImportAcc = item.AC_CD + ' - ' + item.AC_NM;
                    break;
                case 'FILL_ACC':
                    this.txtFillACC = item.AC_CD;
                    this.txtFillACCNM = item.AC_NM;
                    this.txtFillACCPK = item.PK;
                    this.txtACCFILL = item.AC_CD + ' - ' + item.AC_NM;
                    break;
                case 'AC_AP_CDNM':
                    this.mstData.AC_AP_CDNM = item.AC_CD + " - " + item.AC_NM;
                    this.mstData.AC_AP_PK = item.PK;
                    break;
                case 'AC_CDNM_SHIP':
                    this.mstData.AC_CDNM_SHIP = item.AC_CD + " - " + item.AC_NM;
                    this.mstData.TAC_ABACCTCODE_PK_SHIP = item.PK;
                    break;
                case 'GRID_ITEM':
                    if (this.sel_GridItem.column.dataField == "AC_CD" || this.sel_GridItem.column.dataField == "AC_NM") {
                        this.$refs.grdItem.setCellValue("AC_CD", item.AC_CD, this.sel_GridItem.data.PK);
                        this.$refs.grdItem.setCellValue("AC_NM", item.AC_NM, this.sel_GridItem.data.PK);
                        this.$refs.grdItem.setCellValue("TAC_ABACCTCODE_PK", item.PK, this.sel_GridItem.data.PK);

                        this.$refs.grdItem.setValueColumnIfNull("AC_CD", item.AC_CD);
                        this.$refs.grdItem.setValueColumnIfNull("AC_NM", item.AC_NM);
                        this.$refs.grdItem.setValueColumnIfNull("TAC_ABACCTCODE_PK", item.PK);
                    }
                    /* else if (this.sel_GridItem.column.dataField == "VAT_AC_CD") {
                                            this.$refs.grdItem.setCellValue("VAT_AC_CD", item.AC_CD, this.sel_GridItem.data.PK);
                                            this.$refs.grdItem.setCellValue("VAT_AC_NM", item.AC_NM, this.sel_GridItem.data.PK);
                                            this.$refs.grdItem.setCellValue("TAC_ABACCTCODE_PK_VAT", item.PK, this.itemClickRow.data.PK);

                                            this.$refs.grdItem.setValueColumnIfNull("VAT_AC_CD", item.AC_CD);
                                            this.$refs.grdItem.setValueColumnIfNull("VAT_AC_NM", item.AC_NM);
                                            this.$refs.grdItem.setValueColumnIfNull("TAC_ABACCTCODE_PK_VAT", item.PK);
                                        }*/
                    break;
            }
        },
        callBackWH(item) {
            this.$refs.grdItem.setCellValue("WH_NAME", item.WH_ID + '' + item.WH_NAME, this.sel_GridItem.data.PK);
            this.$refs.grdItem.setCellValue("TIN_WAREHOUSE_PK", item.PK, this.sel_GridItem.data.PK);
            this.$refs.grdItem.setValueColumnIfNull("WH_NAME", item.WH_ID + '' + item.WH_NAME);
            this.$refs.grdItem.setValueColumnIfNull("TIN_WAREHOUSE_PK", item.PK);
        },
        callBackPLCenter(item) {
            if(this.PLMaterShow == true){
                this.txt_FillPLCD = item.CODE;
                this.txt_FillPLNM = item.NAME;
                this.txt_FillPLPK = item.PK;
                this.txt_FillPL = item.CODE + ' - ' + item.NAME;
            }else{
                this.$refs.grdItem.setValueColumnIfNull("PL_CD", item.CODE);
                this.$refs.grdItem.setValueColumnIfNull("PL_NM", item.NAME);
                this.$refs.grdItem.setValueColumnIfNull("TAC_ABPL_PK", item.PK);

                this.$refs.grdItem.setCellSelected("PL_CD", item.CODE);
                this.$refs.grdItem.setCellSelected("PL_NM", item.NAME);
                this.$refs.grdItem.setCellSelected("TAC_ABPL_PK", item.PK);
            }
        },
        callBackPartner(item) {

            switch (this._actionPopup) {
                case "VENDER":
                    this.txt_Vender = item.PARTNER_ID;
                    break;
                case "BUSPARTNER_CDNM":
                    this.mstData.BUSPARTNER_CDNM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                    this.mstData.BUSPARTNER_PK = item.PK;
                    this.mstData.AP_CDNM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                    this.mstData.AP_PK = item.PK;
                    this.mstData.DELI_CDNM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                    this.mstData.DELI_PK = item.PK;
                    this.mstData.PAID_CDNM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                    this.mstData.PAID_PK = item.PK;
                    break;
                case "AP_CDNM":
                    this.mstData.AP_CDNM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                    this.mstData.AP_PK = item.PK;
                    break;
                case "DELI_CDNM":
                    this.mstData.DELI_CDNM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                    this.mstData.DELI_PK = item.PK;
                    break;
                case "PAID_CDNM":
                    this.mstData.PAID_CDNM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                    this.mstData.PAID_PK = item.PK;
                    break;
                case "VAT_CUSTOM_CDNM":
                    this.mstData.VAT_CUSTOM_CDNM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                    this.mstData.VAT_CUSTOM_PK = item.PK;
                    break;
                case "SHIP_BY":
                    this.mstData.SHIP_BY_IDNM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                    this.mstData.TCO_BUSPARTNER_PK_SHIP = item.PK;
                    break;
            }
        },
        callBackDynamicDialog(item) {
            if (this.tabAp == "tab_Control") {
                if (!this.multiSelectMode) {
                    this.$refs.grdControl.setCellValue("ITEM_NM", item.CODE, this.sel_GridControl.data.PK);
                    this.$refs.grdControl.setCellValue("ITEM_LNM", item.NAME, this.sel_GridControl.data.PK);
                    this.$refs.grdControl.setCellValue("TABLE_NM", item.TABLE_NM, this.sel_GridControl.data.PK);
                    this.$refs.grdControl.setCellValue("ITEM_TABLE_PK", item.PK, this.sel_GridControl.data.PK);
                    this.$refs.grdControl.setCellValue("TAC_ABITEM_PK", item.PK, this.sel_GridControl.data.PK);
                } else {
                    item.forEach((e) => {
                        this.$refs.grdControl.addRowStruct({
                            ITEM: "",
                            ITEM_NM: e.CODE,
                            ITEM_LNM: e.NAME,
                            TABLE_NM: e.TABLE_NM,
                            ITEM_TABLE_PK: e.PK,
                            TAC_ABITEM_PK: e.PK,
                            TAC_CRDA_PK: this.mstData.TAC_CRDA_PK,
                        });
                    });
                    this.$refs.grdControl.getDataGridViewControl().refresh();
                }
            } else if (this.tabAp == "tab_Item") {
                if (!this.multiSelectMode) {
                    this.$refs.grdItem.setCellValue("TCO_ITEM_PK", item.PK, this.sel_GridItem.data.PK);
                    this.$refs.grdItem.setCellValue("ITEM_CODE", item.ITEM_CODE, this.sel_GridItem.data.PK);
                    this.$refs.grdItem.setCellValue("ITEM_NAME", item.ITEM_NAME, this.sel_GridItem.data.PK);
                    this.$refs.grdItem.setCellValue("AP_UNIT", item.AP_UNIT, this.sel_GridItem.data.PK);
                    this.$refs.grdItem.getDataGridViewControl().refresh();
                } else {
                    if (this.lstGetData == "OAP") {
                        item.forEach((e) => {
                            console.log(e);
                            var v_tr_vat_amt = null;
                            var v_bk_vat_amt = null;
                            var v_vat_amt = null;
                            var v_amt4tax = 0;
                            var v_tax_net_value = 0;

                            v_tax_net_value =  Math.round(parseInt(Number(e.AP_TRFAMT) * self.mstData.TR_RATE_TAX / self.mstData.TAX_EX_RATE),2);
                            v_amt4tax = Number(Number(e.AP_TRFAMT) * self.mstData.TAX_EX_RATE / self.mstData.AP_TAX); //tuyen.truong 202105 chuyen sang VAT CCY

                            if (this.mstData.AP_TAX == "NO" || this.mstData.AP_TAX == "NONE") {
                                v_tr_vat_amt = "";
                                v_bk_vat_amt = "";
                                v_vat_amt = "";
                            } else if (this.mstData.AP_TAX == "0") {
                                v_tr_vat_amt = 0;
                                v_bk_vat_amt = 0;
                                v_vat_amt = 0;
                            } else {
                               const l_vat = this.cbo_ApTax.find(x => x.CODE == this.mstData.AP_TAX); 
                                var l_val_3 = l_vat.VAL3;
                                v_tr_vat_amt = Math.round(
                                    (parseInt(Number(l_val_3)) / 100) * v_amt4tax,
                                    2
                                );
                                v_bk_vat_amt = Math.round(v_tr_vat_amt * (self.mstData.TAX_EX_RATE / self.mstData.BK_RATE), self.precision);
                                v_vat_amt = Math.round(v_tr_vat_amt * (self.mstData.TAX_EX_RATE / self.mstData.AP_TAX), self.precision);
                            }

                            this.$refs.grdItem.addRowStruct({
                                ITEM_CODE: e.ITEM_CODE,
                                ITEM_NAME: e.ITEM_NAME,
                                TCO_ITEM_PK: e.TCO_ITEM_PK,
                                REMARK: this.mstData.DESCRIPTION, //item.REMARK,
                                REMARK2: this.mstData.DESCRIPTION_LOCAL, //item.REMARK2,
                                AC_CD: e.AC_CD,
                                AC_NM: e.AC_NM,
                                TAC_ABACCTCODE_PK: e.TAC_ABACCTCODE_PK,
                                VAT_AC_CD: e.VAT_AC_CD,
                                VAT_AC_NM: e.VAT_AC_NM,
                                CALCULATE_TAX_NET_VAT: v_amt4tax, 
                                VAT_NET_VALUE: v_tax_net_value,
                                VAT_TAX : this.mstData.AP_TAX,
                                IMPVAT_FAMT: v_tr_vat_amt,
                                IMPVAT_AMT: v_bk_vat_amt,
                                VAT_AMT: v_vat_amt,
                                TAC_ABACCTCODE_PK_VAT: e.TAC_ABACCTCODE_PK_VAT,
                                TAC_CRDA_PK: this.mstData.PK,
                                IMPVAT_TAX: this.mstData.AP_TAX,
                                AP_COST_YN: "Y",
                                AP_UNIT: e.AP_UNIT,
                                AP_UPRICE: e.AP_UPRICE,
                                ACTUAL_QTY: e.AP_QTY,
                                AP_QTY: e.AP_QTY,
                                DIFF_QTY: '',
                                AP_TRFAMT: e.AP_TRFAMT, //item.TR_NET_AMT,
                                AP_TRAMT: e.AP_TRAMT, //item.BK_NET_AMT,
                                TAC_ABPL_PK: e.TAC_ABPL_PK,
                                PO_NO: e.VOUCHER_NO,
                                PL_CD: e.PL_CD,
                                PL_NM: e.PL_NM,
                                TIN_WAREHOUSE_PK: e.TIN_WAREHOUSE_PK,
                                WH_NAME: e.WH_NAME,
                                TAX_NET_VALUE:v_tax_net_value,
                                TAC_CRDAD_OTHER_PK: e.PK

                            });

                        });
                        this.$refs.grdItem.getDataGridViewControl().refresh();
                    }
                    else{
                        var cnt = this.$refs.grdItem.getDataSource().length;
                           

                            item.forEach((e) => {
                                 cnt = cnt + 1;
                                this.$refs.grdItem.addRowStruct({
                                    TCO_ITEM_PK: e.PK,
                                    ITEM_CODE: e.ITEM_CODE,
                                    ITEM_NAME: e.ITEM_NAME,
                                    AP_UNIT: e.UOM,
                                    REMARK: this.mstData.DESCRIPTION,
                                    REMARK2: this.mstData.DESCRIPTION_LOCAL,
                                    TAC_CRDA_PK: this.mstData.TAC_CRDA_PK,
                                    VAT_RATE: this.mstData.AP_TAX,
                                    AP_COST_YN: this.chkCost,
                                    SEQ_ITEM: cnt
                                });
                            });
                            this.$refs.grdItem.getDataGridViewControl().refresh();
                    }
                    
                }
            }
        },
        /*======================================================Grid Action==============================================*/
        OnCellClickGridLeft(e) {
            if (e.rowType == "data") {
                this.mstData.TAC_CRDA_PK = e.data.TAC_CRDA_PK;
                this.mstData.TAC_HGTRH_PK = '';
                this.leftclick = true;
                // console.log('vng-154-dvg^_^: > file: 6050050.vue > line 1428 > OnCellClickGridLeft > this.leftclick', this.leftclick);
                this.OnClick('RIGHT_DATA');
            }
        },
        OnCellDblClickGridControl(e) {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification("warning", this.$t("cannot_modify_this_slip"), "", 1000);
            }

            if (e.column.dataField !== "ITEM") {
                this.sel_GridControl = e;
                this.dialogTitle = this.$t("control_item");
                this.codeLabel = this.$t("item_name");
                this.nameLabel = this.$t("item_name_local");
                this.dynamicHeader = this.BuildDynamicHeader("TAC_ABITEM");
                this.procedure = "AC_SEL_6050050_CTL_ITEM_POPUP";
                this.moreParas = null;
                this.autoSearch = true;
                this.multiSelectMode = false;
                this.$refs.refDynamicDialog.dialogIsShow = true;
            }
        },
        async OnCellDblClickGridItem(e) {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification("warning", this.$t("cannot_modify_this_slip"), "", 1000);
            }
            this.sel_GridItem = e;
            this.multiSelectMode = false;

            if (e.column.dataField == "AC_CD" || e.column.dataField == "AC_NM") {
                this.OpenPopup("GRID_ITEM");
            } else if (e.column.dataField == "PL_CD") {
                this.PLMaterShow=false;
                this.$refs.refPLCenter.dialogIsShow = true;
            } else if (e.column.dataField === "WH_NAME") {
                this.$refs.warehouseDialog.dialogIsShow = true;
            } else if (e.column.dataField == "ITEM_CODE" || e.column.dataField == "ITEM_NAME") {
                this.dialogTitle = this.$t("item_code");
                this.listLabel = this.$t("item_group");
                this.codeLabel = this.$t("item_code");
                this.nameLabel = this.$t("item_name");
                this.dynamicHeader = this.BuildDynamicHeader("TLG_IT_ITEM");
                this.procedure = "LG_SEL_ITEM_DYNAMIC_DLG";
                this.moreParas = null;
                this.autoSearch = true;
                this.multiSelectMode = false;
                this.$refs.refDynamicDialog.dialogIsShow = true;
            }
        },
        onAfterLoadGridItem() {

            this.OnSumDtl();
            this.OnSum_Allocate();
            this.OnSum_ImpTaxAmt();
            this.OnSum_ExciseAmt();
            this.OnSum_EnvAmt();
            this.OnSum_VAT();
            this.leftclick = false;
        },
        OnEditDtl(newData, value, currentRowData, colnm) {
            if (colnm == 'AP_UPRICE' || colnm == 'AP_QTY') {
                if (colnm == 'AP_UPRICE') {
                    newData.AP_UPRICE = value;
                }
                if (colnm == 'AP_QTY') {
                    newData.AP_QTY = value;
                }
                var l_uprice = (colnm == 'AP_UPRICE') ? newData.AP_UPRICE : currentRowData.AP_UPRICE;
                var l_qty = (colnm == 'AP_QTY') ? newData.AP_QTY : currentRowData.AP_QTY;
                var l_net_tramt = Number(l_uprice) * Number(l_qty); // trans amt
                var l_bk_rate = Number(this.mstData.BK_RATE);
                var l_tr_rate = Number(this.mstData.TR_RATE);
                var l_net_bkamt = Number(l_net_tramt * l_tr_rate / l_bk_rate);
                newData.AP_TRFAMT = this.FormatCalculate(this.mstData.TR_CCY, l_net_tramt);
                newData.AP_TRAMT = this.FormatCalculate(this.sel_BookCcy, l_net_bkamt);

                var l_tr_rate_tax = Number(this.mstData.TR_RATE_TAX);
                var l_vat_ex_rate = Number(this.mstData.TAX_EX_RATE);
                var l_tax_net_value = Number(l_net_tramt * l_tr_rate_tax / l_vat_ex_rate); //tuyen.truong 202105 chuyen sang VAT CCY
                newData.TAX_NET_VALUE = this.FormatCalculate(this.mstData.TR_CCY, l_tax_net_value);
                this.OnCal_VAT(newData, newData.TAX_NET_VALUE, currentRowData, "TAX_NET_VALUE");

            }
            if (colnm == 'AP_TRFAMT') {
                newData.AP_TRFAMT = value;
                var l_net_tramt = newData.AP_TRFAMT;
                var l_tr_rate_tax = Number(this.mstData.TR_RATE);  //Number(this.mstData.TR_RATE_TAX);
                var l_vat_ex_rate = Number(this.mstData.TAX_EX_RATE);
                var l_tax_net_value = Number(l_net_tramt * l_tr_rate_tax / l_vat_ex_rate); //tuyen.truong 202105 chuyen sang VAT CCY 
                newData.AP_TRAMT = this.FormatCalculate(this.sel_BookCcy, l_tax_net_value);
            }
            if (colnm == 'TAX_NET_VALUE') {
                //console.log('TAX_NET_VALUE');
                //newData.AP_TRFAMT = value;
                var l_net_tramt = newData.AP_TRFAMT;
                var l_tr_rate_tax = Number(this.mstData.TR_RATE_TAX);  
                var l_vat_ex_rate = Number(this.mstData.TAX_EX_RATE);
                var l_tax_net_value = Number(l_net_tramt * l_tr_rate_tax / l_vat_ex_rate); 
                newData.TAX_NET_VALUE = this.FormatCalculate(this.sel_BookCcy, l_tax_net_value);
                newData.IMP_NET_AMT = this.FormatCalculate(this.sel_BookCcy, l_tax_net_value);
            }
            this.OnSumDtl();
        },
        OnSumDtl() {
            var l_sum_Inv_Net_Tr_Amt = 0,
                l_sum_Inv_Net_Bk_Amt = 0;

            this.$refs.grdItem.getDataSource().forEach(e => {
                l_sum_Inv_Net_Tr_Amt += Number(e.AP_TRFAMT);
                l_sum_Inv_Net_Bk_Amt += Number(e.AP_TRAMT);
            });
            this.txt_TransAmt = l_sum_Inv_Net_Tr_Amt.toFixed(3);
            this.txt_BooksAmt = l_sum_Inv_Net_Bk_Amt.toFixed(3);
        },
        OnEditDtl_Allocate(newData, value, currentRowData, colnm) {
            if (colnm == 'EXP_ALLOCATE_FAMT') {
                newData.EXP_ALLOCATE_FAMT = value;
                this.OnCal_VAT(newData, newData.EXP_ALLOCATE_FAMT, currentRowData, "EXP_ALLOCATE_FAMT");
                //     var l_ratio = currentRowData.ALLOCATE_RATIO;
                //     var l_tr_amt = currentRowData.ALLOCATE_AP_TRFAMT;
                //     var l_bk_amt = currentRowData.ALLOCATE_NET_VALUE;
                //     var l_allo_tramt = Number(l_tr_amt) * Number(l_ratio) / 100;
                //     var l_allo_bkamt = Number(l_bk_amt) * Number(l_ratio) / 100;
                //     l_allo_tramt = FormatCalculate(lstTransCcy.value, l_allo_tramt);
                //     l_allo_bkamt = FormatCalculate(lstBook_Ccy.value, l_allo_bkamt);

                //     if (lstVATCurr.value == 'VND' && lstBook_Ccy.value == "VND") {
                //         grdDtlAllocate.SetGridText(event.row, g_Alc_AlcTransAmt, l_allo_bkamt);
                //         grdDtlAllocate.SetGridText(event.row, g_Alc_AlcBooksAmt, l_allo_bkamt);
                //     } else {
                //         grdDtlAllocate.SetGridText(event.row, g_Alc_AlcTransAmt, l_allo_tramt);
                //         grdDtlAllocate.SetGridText(event.row, g_Alc_AlcBooksAmt, l_allo_bkamt);
                //     }
            }
        },
        OnDivideAllocate() {

            var l_allo_fee = 0;
            var i;
            var l_tot_tr_amt = 0,
                l_allo_tr_amt = 0,
                l_cal_tr_amt = 0,
                l_cal_bk_amt = 0;
            var l_tot_bk_amt = 0,
                l_allo_bk_amt = 0;

            var l_tr_rate = 0;

            l_tr_rate = Number(this.mstData.EX_RATE);

            l_allo_fee = Number(this.txt_AlloTransAmt);

            var l_bk_rate = Number(this.mstData.BK_RATE);
            var l_allo_fee_bk = Number(l_allo_fee) * l_tr_rate / l_bk_rate;

            l_allo_fee_bk = this.FormatCalculate(this.sel_BookCcy, l_allo_fee_bk);
            this.txt_AlloBooksAmt = l_allo_fee_bk;

            this.$refs.grdItem.getDataSource().forEach(e => {
                if (e._rowstatus != "i" && e._rowstatus != "d") {
                    e._rowstatus = "u";
                }
            });
            var l_sum_nsub1 = 0,
                l_sum_nsub1_bk = 0;

            this.$refs.grdItem.getDataSource().forEach(e => {
                l_tot_tr_amt += Number(e.ALLOCATE_AP_TRFAMT);
                l_tot_bk_amt += Number(e.ALLOCATE_NET_VALUE);
            });
            const dtData = this.$refs.grdItem.getDataSource();
            for (i = 0; i < dtData.length - 1; i++) {
                if (this.sel_VatCcy == 'VND' && this.sel_BookCcy == "VND") {
                    l_cal_tr_amt = Number(dtData[i].ALLOCATE_NET_VALUE);
                    //l_allo_tr_amt = Number(l_allo_fee_bk * l_cal_tr_amt / l_tot_bk_amt);
                    l_allo_tr_amt = Number(l_allo_fee * l_cal_tr_amt / l_tot_bk_amt);
                    l_allo_tr_amt = this.FormatCalculate(this.sel_VatCcy, l_allo_tr_amt);
                    dtData[i].EXP_ALLOCATE_FAMT = l_allo_tr_amt;
                    l_cal_bk_amt = Number(dtData[i].ALLOCATE_NET_VALUE);
                    l_allo_bk_amt = Number(l_allo_fee_bk * l_cal_bk_amt / l_tot_bk_amt);
                    l_allo_bk_amt = this.FormatCalculate(this.sel_BookCcy, l_allo_bk_amt);
                    dtData[i].EXP_ALLOCATE_AMT = l_allo_bk_amt;
                    l_sum_nsub1 += l_allo_tr_amt;
                    l_sum_nsub1_bk += l_allo_bk_amt;
                } else {
                    l_cal_tr_amt = Number(dtData[i].ALLOCATE_AP_TRFAMT);
                    l_allo_tr_amt = Number(l_allo_fee * l_cal_tr_amt / l_tot_tr_amt);
                    l_allo_tr_amt = this.FormatCalculate(this.mstData.TR_CCY, l_allo_tr_amt);
                    dtData[i].EXP_ALLOCATE_FAMT = l_allo_tr_amt;
                    l_cal_bk_amt = Number(dtData[i].ALLOCATE_NET_VALUE);
                    l_allo_bk_amt = Number(l_allo_fee_bk * l_cal_bk_amt / l_tot_bk_amt);
                    l_allo_bk_amt = this.FormatCalculate(this.sel_BookCcy, l_allo_bk_amt);
                    dtData[i].EXP_ALLOCATE_AMT = l_allo_bk_amt;
                    l_sum_nsub1 += l_allo_tr_amt;
                    l_sum_nsub1_bk += l_allo_bk_amt;
                }
            }
            if (dtData.length > 0) {
                if (this.sel_VatCcy == 'VND' && this.sel_BookCcy == "VND") {
                    dtData[dtData.length - 1].EXP_ALLOCATE_FAMT = l_allo_fee - l_sum_nsub1;
                    dtData[dtData.length - 1].EXP_ALLOCATE_AMT = l_allo_fee_bk - l_sum_nsub1_bk;
                } else {
                    dtData[dtData.length - 1].EXP_ALLOCATE_FAMT = l_allo_fee - l_sum_nsub1;
                    dtData[dtData.length - 1].EXP_ALLOCATE_AMT = l_allo_fee_bk - l_sum_nsub1_bk;
                }
            }
            //percentage Ratio
            l_sum_nsub1 = 0;
            for (i = 0; i < dtData.length - 1; i++) {
                l_allo_tr_amt = dtData[i].EXP_ALLOCATE_FAMT;
                if (l_allo_fee != 0) {
                    l_cal_tr_amt = Number(l_allo_tr_amt * 100 / l_allo_fee);
                } else {
                    l_cal_tr_amt = 0;
                }
                l_cal_tr_amt = Math.round(l_cal_tr_amt * 100 / 100);
                l_sum_nsub1 += l_cal_tr_amt;
                dtData[i].ALLOCATE_RATIO = l_cal_tr_amt;
            }
            if (dtData.length > 0) {

                dtData[dtData.length - 1].ALLOCATE_RATIO = 100 - l_sum_nsub1;
            }
            // this.OnCal_VAT();
        },
        OnSum_Allocate() {
            var l_sum_Tr_Amt = 0,
                l_sum_Bk_Amt = 0;

            this.$refs.grdItem.getDataSource().forEach(e => {
                l_sum_Tr_Amt += Number(e.EXP_ALLOCATE_FAMT);
                l_sum_Bk_Amt += Number(e.EXP_ALLOCATE_AMT);
            });
            this.txt_AlloTransAmt = l_sum_Tr_Amt.toFixed(3);
            this.txt_AlloBooksAmt = l_sum_Bk_Amt.toFixed(3);
        },
        OnChangeFOB() {
            // if (this.mstData.FOB_YN == "T") // checked FOB
            // {
            //     if (grdDtlAllocate.rows > 1) {
            //         grdDtlAllocate.SetGridText(1, g_Alc_FOB_Price, 'Y');
            //         grdDtlAllocate.SetGridText(1, g_Alc_Ex_Rate, txtExRate.GetData());

            //     }
            // } else {
            //     if (grdDtlAllocate.rows > 1) {
            //         grdDtlAllocate.SetGridText(1, g_Alc_FOB_Price, 'N');
            //         grdDtlAllocate.SetGridText(1, g_Alc_Ex_Rate, "");
            //     }
            // }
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
        OnEditDtl_Imp(newData, value, currentRowData, colnm) {
            var l_trrate = 0;
            var l_bkrate = 0;

            var l_tax_trans = 0;
            var l_tax_books = 0;
            var l_tax_vnd = 0;
            l_trrate = Number(this.mstData.TAX_EX_RATE);
            l_bkrate = Number(this.mstData.BK_RATE);

            if (colnm == "IMP_TAX") {
                newData.IMP_TAX = value;
                const l_vat = this.cbo_ApTax.find(x => x.CODE == value); 
                var l_val_3 = l_vat.VAL3;
                var l_tax_rate = newData.IMP_TAX;
                if (l_tax_rate == "01" || l_tax_rate == "NO") //none VAT
                {
                    newData.IMP_FAMT = "";
                    newData.IMP_AMT = "";
                } else if (l_tax_rate == "01") {
                    newData.IMP_FAMT = "0";
                    newData.IMP_AMT = "0";
                } else {

                    var l_tr_amt = 0; // Trans Amt 
                    var l_net_book = 0; // Books Amt

                   // l_tax_rate = Number(l_tax_rate);
                    l_tr_amt = currentRowData.IMP_NET_AMT; // Trans Amt 202105 tuyen.truong get col tax net Value to calcultate import tax

                    l_tax_trans = Number(l_tr_amt * l_val_3 / 100);
                    l_tax_trans = this.FormatCalculate(this.sel_VatCcy, l_tax_trans);

                    l_tax_books = Number(l_tax_trans / l_bkrate);
                    l_tax_books = this.FormatCalculate(this.sel_BookCcy, l_tax_books);

                    l_tax_vnd = Number(l_tax_trans / l_trrate);
                    l_tax_vnd = this.FormatCalculate(this.sel_VatCcy, l_tax_vnd);

                    newData.IMP_FAMT = l_tax_vnd;
                    newData.IMP_AMT = l_tax_books;

                    this.OnCal_VAT(newData, newData.IMP_FAMT, currentRowData, "IMP_FAMT");
                }
            } else if (colnm == 'IMP_FAMT') { 
                newData.IMP_FAMT = value;
                l_tax_trans = newData.IMP_FAMT;

                l_tax_books = Number(l_tax_trans / l_bkrate);
                l_tax_books = this.FormatCalculate(this.sel_BookCcy, l_tax_books);

                l_tax_vnd = Number(l_tax_trans / l_trrate);
                l_tax_vnd = this.FormatCalculate(this.sel_VatCcy, l_tax_vnd);

                newData.IMP_AMT = l_tax_books;
                this.OnCal_VAT(newData, newData.IMP_FAMT, currentRowData, "IMP_FAMT");
            } else if (colnm == 'IMP_AMT') {
                newData.IMP_AMT = value;
            }
            this.OnSum_ImpTaxAmt();
        },
        OnSum_ImpTaxAmt() {
            var i, l_sum_tax_trans = 0,
                l_sum_tax_book = 0;

            this.$refs.grdItem.getDataSource().forEach(e => {
                l_sum_tax_trans += Number(e.IMP_FAMT);
                l_sum_tax_book += Number(e.IMP_AMT);
            });
            this.txt_ImpTransAmt = l_sum_tax_trans.toFixed(3);
            this.txt_ImpBooksAmt = l_sum_tax_book.toFixed(3);
        },
        OnEditDtl_Exc(newData, value, currentRowData, colnm) {
            if (colnm == 'EXC_TAX') {
                newData.EXC_TAX = value;
                const l_vat = this.cbo_ApTax.find(x => x.CODE == value); 
                var l_val_3 = l_vat.VAL3;
            }
            if (colnm == 'EXC_FAMT') {
                newData.EXC_FAMT = value;
            }
            if (colnm == 'EXC_AMT') {
                newData.EXC_AMT = value;
            }
            var l_tax_rate = (colnm == 'EXC_TAX') ? newData.EXC_TAX : currentRowData.EXC_TAX;
            if (l_tax_rate == "01" || l_tax_rate == "NO") //none 
            {
                newData.EXC_FAMT = '';
                newData.EXC_AMT = '';
            } else if (l_tax_rate == "01") {
                newData.EXC_FAMT = '0';
                newData.EXC_AMT = '0';
            } else {
                //l_tax_rate = Number(l_tax_rate);
                var l_tr_amt = currentRowData.ETC_NET_AMT;

                var l_trrate = Number(this.mstData.TAX_EX_RATE);
                var l_bkrate = Number(this.mstData.BK_RATE);

                var l_tax_trans = Number(l_tr_amt * l_val_3 / 100);
                l_tax_trans = Number(l_tax_trans / l_trrate);

                var l_tax_books = Number(l_tax_trans * l_trrate / l_bkrate);

                l_tax_books = this.FormatCalculate(this.sel_BookCcy, l_tax_books);

                l_tax_trans = this.FormatCalculate(this.sel_VatCcy, l_tax_trans);

                newData.EXC_FAMT = l_tax_trans;
                newData.EXC_AMT = l_tax_books;
            }
            this.OnCal_VAT(newData, newData.EXC_FAMT, currentRowData, "EXC_FAMT");
            this.OnSum_ExciseAmt();
        },
        OnSum_ExciseAmt() {
            var i, l_sum_tax_trans = 0,
                l_sum_tax_book = 0;

            this.$refs.grdItem.getDataSource().forEach(e => {
                l_sum_tax_trans += Number(e.EXC_FAMT);
                l_sum_tax_book += Number(e.EXC_AMT);
            });
            this.txt_EctTransAmt = l_sum_tax_trans.toFixed(3);
            this.txt_EctBooksAmt = l_sum_tax_book.toFixed(3);
        },
        OnEditDtl_EnvTax(newData, value, currentRowData, colnm) {
            //thue moi truong user tu nhap tay 
            var v_tax_trans = 0;
            var v_vat_ex_rate = 0;
            v_vat_ex_rate = (this.mstData.TAX_EX_RATE);
            var l_bkrate = Number(this.mstData.BK_RATE);
            if (colnm == 'ENVIRONMENT_TAX_RATE') {
                newData.ENVIRONMENT_TAX_RATE = value;
            }
            if (colnm == 'ENVIRONMENT_TAX_FAMT') {
                newData.ENVIRONMENT_TAX_FAMT = value;
                v_tax_trans = newData.ENVIRONMENT_TAX_FAMT;
                v_tax_trans = Number(v_tax_trans * v_vat_ex_rate / l_bkrate);
                v_tax_trans = this.FormatCalculate(this.sel_BookCcy, v_tax_trans);
                newData.ENVIRONMENT_TAX_AMT = v_tax_trans;

                this.OnCal_VAT(newData, newData.ENVIRONMENT_TAX_AMT, currentRowData, "ENVIRONMENT_TAX_AMT");
            }

            this.OnSum_EnvAmt();
        },
        OnSum_EnvAmt() {
            var i, l_sum_tax_trans = 0,
                l_sum_tax_book = 0;

            this.$refs.grdItem.getDataSource().forEach(e => {
                l_sum_tax_trans += Number(e.ENVIRONMENT_TAX_FAMT);
                l_sum_tax_book += Number(e.ENVIRONMENT_TAX_AMT);
            });
            this.txt_EnvTransAmt = l_sum_tax_trans.toFixed(3);
            this.txt_EnvBooksAmt = l_sum_tax_book.toFixed(3);
        },
        OnEditDtl_VAT(newData, value, currentRowData, colnm) {
            var i, v_tot_trans_amt = 0,
                v_tot_books_amt = 0;
            var l_trrate = Number(this.mstData.TAX_EX_RATE);
            var l_bkrate = Number(this.mstData.BK_RATE);
            var l_vat ='';
            var l_val_3 = '';
            if (colnm == "VAT_TAX") {
                newData.VAT_TAX = value;
                var l_tr_amt = Number(currentRowData.VAT_NET_VALUE);  
                var l_vat_rate = newData.VAT_TAX = value;
                l_vat = this.cbo_ApTax.find(x => x.CODE == l_vat_rate); 
                l_val_3 = l_vat.VAL3;
                if (l_vat_rate == "01") // || l_vat_rate == "NO")//none VAT
                {
                    newData.IMPVAT_FAMT = '';
                    newData.IMPVAT_AMT = '';
                    newData.VAT_AMT = '';
                } else if (l_vat_rate == "NO") {
                    newData.IMPVAT_FAMT = '0';
                    newData.IMPVAT_AMT = '0';
                    newData.VAT_AMT = '0';
                } else {
                    //l_vat_rate = Number(l_vat_rate);
                    var l_vat_trans = Number(l_tr_amt * l_val_3 / 100);

                    var l_vat_books = Number(l_vat_trans * l_trrate / l_bkrate);

                    l_vat_books = this.FormatCalculate(this.sel_BookCcy, l_vat_books);
                    var l_vat_vnd = 0;
                    if (this.sel_BookCcy == this.sel_VatCcy) //(lstBook_Ccy.value == 'VND')
                    {
                        l_vat_vnd = l_vat_books;
                    } else {
                        l_vat_vnd = l_vat_trans;
                    }
                    //alert(l_vat_vnd);
                    l_vat_vnd = this.FormatCalculate(this.sel_VatCcy, l_vat_vnd);
                    l_vat_trans = this.FormatCalculate(this.sel_VatCcy, l_vat_trans);

                    newData.IMPVAT_FAMT = l_vat_trans;
                    newData.IMPVAT_AMT = l_vat_books;
                    newData.VAT_AMT = l_vat_vnd;
                }

            } else if (colnm == "IMPVAT_FAMT") {
                newData.IMPVAT_FAMT = value;
                var l_trrate = Number(this.mstData.TAX_EX_RATE);
                var l_bkrate = Number(this.mstData.BK_RATE);
                var l_vat_trans = Number(newData.IMPVAT_FAMT);

                var l_vat_vnd = Number(l_vat_trans * l_trrate);
                l_vat_vnd = this.FormatCalculate("VND", l_vat_vnd);

                newData.VAT_AMT = l_vat_vnd;

                var l_vat_rate = "";
                l_vat_rate = currentRowData.VAT_TAX;
                
                l_vat = this.cbo_ApTax.find(x => x.CODE == l_vat_rate); 
                l_val_3 = l_vat.VAL3;
                var l_net_books = Number(currentRowData.VAT_NET_VALUE);
                var l_vat_books = 0; //Number(l_net_books * l_vat_rate / 100 );
                if (l_vat_rate != "01" && l_vat_rate != "NO") {
                    l_vat_books = Number(l_net_books * Number(l_val_3) / 100);
                } else {
                    l_vat_books = 0;
                }
                l_vat_books = this.FormatCalculate(this.sel_BookCcy, l_vat_books);

                if (this.sel_VatCcy == 'VND' && this.sel_BookCcy == "VND") {
                  //  l_vat_rate = currentRowData.VAT_TAX;
                    l_vat_books = this.FormatCalculate(this.sel_VatCcy, Number(l_net_books * Number(l_val_3) / 100));

                    newData.IMPVAT_AMT = l_vat_books;
                    newData.VAT_AMT = l_vat_books;

                } else {
                    newData.IMPVAT_AMT = l_vat_books;
                }

            } else if (colnm == 'IMPVAT_AMT') {
                newData.IMPVAT_AMT = value;
                var l_vat_books = Number(newData.IMPVAT_AMT);
                var l_bkrate = Number(this.mstData.BK_RATE);
                var l_vat_tax_VND = Math.round(Number(l_vat_books * l_bkrate));

                if (this.sel_VatCcy == 'VND' && this.sel_BookCcy == "VND") {
                    newData.VAT_AMT = l_vat_books;
                } else {
                    newData.VAT_AMT = l_vat_tax_VND;
                }

            }
            console.log(this.$refs.grdItem.getDataSource());
            this.OnSum_VAT();
        },
        OnSum_VAT() {

            var i, l_sum_tax_trans = 0,
                l_sum_tax_book = 0;

            this.$refs.grdItem.getDataSource().forEach(e => {
                l_sum_tax_trans += Number(e.IMPVAT_FAMT);
                l_sum_tax_book += Number(e.IMPVAT_AMT);
            });
            this.txt_VatTransAmt = l_sum_tax_trans.toFixed(3);
            this.txt_VatBooksAmt = l_sum_tax_book.toFixed(3);
        },
        OnCal_VAT(newData, value, currentRowData, colnm) {

            var TAX_NET_VALUE = (colnm == 'TAX_NET_VALUE') ? value : currentRowData.TAX_NET_VALUE;
            var EXP_ALLOCATE_FAMT = (colnm == 'EXP_ALLOCATE_FAMT') ? value : currentRowData.EXP_ALLOCATE_FAMT;
            var IMP_FAMT = (colnm == 'IMP_FAMT') ? value : currentRowData.IMP_FAMT;
            var EXC_FAMT = (colnm == 'EXC_FAMT') ? value : currentRowData.EXC_FAMT;
            var ENVIRONMENT_TAX_FAMT = (colnm == 'ENVIRONMENT_TAX_FAMT') ? value : currentRowData.ENVIRONMENT_TAX_FAMT;

            var l_trrate = Number(this.mstData.TAX_EX_RATE);
            var l_bkrate = Number(this.mstData.BK_RATE);
            var vat_net_value = Number(TAX_NET_VALUE) + Number(EXP_ALLOCATE_FAMT) + Number(IMP_FAMT) + Number(EXC_FAMT) + Number(ENVIRONMENT_TAX_FAMT);
            newData.VAT_NET_VALUE = vat_net_value;

            var l_tr_amt = Number(newData.VAT_NET_VALUE);
            var l_vat_rate = currentRowData.VAT_TAX;
            if (l_vat_rate == "01") // || l_vat_rate == "NO")//none VAT
            {
                newData.IMPVAT_FAMT = '';
                newData.IMPVAT_AMT = '';
                newData.VAT_AMT = '';
            } else if (l_vat_rate == "NO") {
                newData.IMPVAT_FAMT = '0';
                newData.IMPVAT_AMT = '0';
                newData.VAT_AMT = '0';
            } else {
                l_vat_rate = Number(l_vat_rate);
                var l_vat_trans = Number(l_tr_amt * l_vat_rate / 100);

                var l_vat_books = Number(l_vat_trans * l_trrate / l_bkrate);

                l_vat_books = this.FormatCalculate(this.sel_BookCcy, l_vat_books);
                var l_vat_vnd = 0;
                if (this.sel_BookCcy == this.sel_VatCcy) //(lstBook_Ccy.value == 'VND')
                {
                    l_vat_vnd = l_vat_books;
                } else {
                    l_vat_vnd = l_vat_trans;
                }
                //alert(l_vat_vnd);
                l_vat_vnd = this.FormatCalculate(this.sel_VatCcy, l_vat_vnd);
                l_vat_trans = this.FormatCalculate(this.sel_VatCcy, l_vat_trans);

                newData.IMPVAT_FAMT = l_vat_trans;
                newData.IMPVAT_AMT = l_vat_books;
                newData.VAT_AMT = l_vat_vnd;
            }

        },
        /*================================================================================================================*/
        toggleLeft() {
            this.showLeft = this.showLeft ? false : true;
            this.leftCols = !this.showLeft ? 0 : 3;
            this.btnIconType = !this.showLeft ? "skip_next" : "skip_prev";
        },
        onDisplayTab() {
            this.showContract = this.showContract ? false : true;
            this.myIcon = !this.showContract ? "up" : "down";
        },
        onCellPrepared(e) {
            if (e.rowType == "data") {
                if (e.column.dataField == "TAX_NET_VALUE" || e.column.dataField == "ALLOCATE_NET_VALUE" || e.column.dataField == "IMP_NET_AMT" || e.column.dataField == "ETC_NET_AMT" ||
                    e.column.dataField == "ENVIRONMENT_NET_VALUE" || e.column.dataField == "VAT_NET_VALUE") {
                    e.cellElement.style.backgroundColor = "#deb887";
                }
            }
        },
        /*================================================================================================================*/
        async OnPrint() {
            const lst_CIRCULARS = await this._getCommonCode("AC150001", "0");
            const CIRCULARS_info = lst_CIRCULARS[0].CODE;
            var company_info = this.cbo_Company.find(x => x.PK == this.sel_Company);
            var report_info = this.reportTypeList.find(x => x.CODE == this.selectedReportType);
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACJS0030";
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                return;
            }
            var R_FILE_TYPE = (report_info.VAL8 == '' || report_info.VAL8 == 'null' || report_info.VAL8 == null ? '.xlsx' : report_info.VAL8); // report ty
            var param = [{
                P_RPT_ID: report_info.VAL1,
                P_RPT_URL: report_info.VAL2,
                P_RPT_FILE: report_info.VAL3,
                P_FILE_TYPE: R_FILE_TYPE,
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
            var file_nm = report_info.VAL1 + "_" + report_info.NAME + "_" + this.user.USER_ID + R_FILE_TYPE;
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
        /*================================================================================================================*/
        initPara() {
            this.mstParas = [
                "_rowstatus",
                'TAC_CRDA_PK', 'TCO_COMPANY_PK', 'TCO_BUSPLACE_PK', 'VOUCHERNO', 'VOUCHER_TYPE', 'TAC_HGTRH_PK',
                'TR_DATE', 'TR_STATUS', 'BSUSER_NM', 'BSUSER_PK', 'BUSPARTNER_CDNM', 'BUSPARTNER_PK', 'DELI_CDNM',
                'DELI_PK', 'AP_CDNM', 'AP_PK', 'PAID_CDNM', 'PAID_PK', 'BK_RATE', 'TR_CCY', 'TR_RATE', 'TR_ENCLOSE',
                'AC_AP_PK', 'AC_AP_CDNM', 'DESCRIPTION', 'DESCRIPTION_LOCAL', 'TR_TYPE_PK', 'TR_TYPE_NM', 'VAT_CUSTOM_PK',
                'VAT_CUSTOM_CDNM', 'MAT_DUE_DATE', 'MAT_DUEDT_EXP', 'VAT_DUE_DATE', 'VAT_DUEDT_EXP', 'TAKEIN_DATE',
                'INVOICE_DATE', 'INVOICE_NO', 'SERIAL_NO', 'AUTO_YN', 'APPO_TYPE', 'ADV_AMT', 'AP_FAMT', 'AP_AMT',
                'TR_SEQ', 'DECLARE_NO', 'AP_TAX', 'FOB_YN', 'TCO_BUSPARTNER_PK_SHIP', 'SHIP_BY_IDNM', 'TAC_ABACCTCODE_PK_SHIP',
                'AC_CDNM_SHIP', 'TR_RATE_TAX', 'TAX_EX_RATE', 'CRT_BY', 'CRT_DT', 'MOD_BY', 'MOD_DT', 'TCO_ORG_PK', 'EX_RATE'
            ];

            this.mstUpdParas = [
                "_rowstatus",
                'TAC_CRDA_PK', 'TCO_COMPANY_PK', 'TCO_BUSPLACE_PK', 'VOUCHERNO', 'VOUCHER_TYPE',
                'TR_DATE', 'BSUSER_PK', 'BUSPARTNER_PK', 'DELI_PK', 'AP_PK', 'PAID_PK', 'BK_RATE', 'TR_CCY', 'TR_RATE',
                'AC_AP_PK', 'DESCRIPTION', 'DESCRIPTION_LOCAL', 'TR_TYPE_PK', 'VAT_CUSTOM_PK',
                'MAT_DUE_DATE','MAT_DUEDT_EXP', 'VAT_DUE_DATE', 'TAKEIN_DATE', 'INVOICE_DATE', 'INVOICE_NO', 'SERIAL_NO', 'AUTO_YN',
                'ADV_AMT',
                'TR_SEQ', 'DECLARE_NO', 'AP_TAX', 'FOB_YN', 'TCO_BUSPARTNER_PK_SHIP', 'TAC_ABACCTCODE_PK_SHIP',
                'TR_RATE_TAX', 'TAX_EX_RATE', 'TCO_ORG_PK', 'EX_RATE'
            ];

            this.dParamUpd = ['PK', 'PO_NO', 'AP_UNIT', 'AP_UPRICE', 'ACTUAL_QTY', 'AP_QTY', 'DIFF_QTY', 'AP_TRFAMT', 'AP_TRAMT', 'AP_COST_YN', 'REMARK', 'REMARK2',
                'TAC_CRDA_PK', 'TCO_ITEM_PK', 'TAC_ABACCTCODE_PK', 'TIN_WAREHOUSE_PK', 'MAT_FAMT', 'MAT_AMT', 'MAT_UNIT', 'MAT_PK', 'TAC_MATTAKEIN_AP_PK',
                'TAC_CINV_AP_PK', 'IMPVAT_TAX', 'TAC_ABPL_PK', 'SEQ_ITEM', 'TAX_NET_VALUE', 'TAC_CRDAD_OTHER_PK',

                'EXP_ALLOCATE_FAMT', 'EXP_ALLOCATE_AMT', 'ALLOCATE_RATIO', 'EX_RATE', 'FOB_YN',
                'IMP_TAX', 'IMP_FAMT', 'IMP_AMT', 'RETURN_IMP_TAX', 'TAC_ABACCTCODE_PK_IMP',
                'EXC_TAX', 'EXC_FAMT', 'EXC_AMT',
                'ENVIRONMENT_TAX', 'ENVIRONMENT_TAX_FAMT', 'ENVIRONMENT_TAX_AMT',
                'VAT_TAX', 'IMPVAT_FAMT', 'IMPVAT_AMT', 'VAT_AMT', 'VAT_REMARK', 'VAT_REMARK2', 'TAC_ABACCTCODE_PK_VAT'

            ]
        },
        initMasterData() {
            this.mstData = {
                _rowstatus: "i",
                TAC_CRDA_PK: '',
                TCO_COMPANY_PK: this.mstData.TCO_COMPANY_PK,
                TCO_BUSPLACE_PK: this.mstData.TCO_BUSPLACE_PK,
                VOUCHERNO: '',
                VOUCHER_TYPE: this.mstData.VOUCHER_TYPE,
                TAC_HGTRH_PK: '',
                TR_DATE: this._CurrentDate(),
                TR_STATUS: 'N',
                BSUSER_NM: this.user.USER_ID + ' - ' + this.user.USER_NAME,
                BSUSER_PK: this.user.PK,
                BUSPARTNER_CDNM: '',
                BUSPARTNER_PK: '',
                DELI_CDNM: '',
                DELI_PK: '',
                AP_CDNM: '',
                AP_PK: '',
                PAID_CDNM: '',
                PAID_PK: '',
                BK_RATE: '1',
                TR_CCY: 'VND',
                TR_RATE: '1',
                TR_ENCLOSE: '',
                AC_AP_PK: this.lst_InitForm ? this.lst_InitForm.TAC_ABACCTCODE_PK : '',
                AC_AP_CDNM: this.lst_InitForm ? this.lst_InitForm.AC_CD + " - " + this.lst_InitForm.AC_NM : '',
                DESCRIPTION: '',
                DESCRIPTION_LOCAL: '',
                TR_TYPE_PK: this.lst_InitForm ? this.lst_InitForm.PK : '',
                TR_TYPE_NM: this.lst_InitForm ? this.lst_InitForm.TR_TYPE + " - " + this.lst_InitForm.TR_TPNM : '',
                VAT_CUSTOM_PK: '',
                VAT_CUSTOM_CDNM: '',
                MAT_DUE_DATE: this._CurrentDate(),
                MAT_DUEDT_EXP: '',
                VAT_DUE_DATE: this._CurrentDate(),
                VAT_DUEDT_EXP: '',
                TAKEIN_DATE: this._CurrentDate(),
                INVOICE_DATE: this._CurrentDate(),
                INVOICE_NO: '',
                SERIAL_NO: '',
                AUTO_YN: this.chkAuto,
                APPO_TYPE: '',
                ADV_AMT: '0',
                AP_FAMT: '0',
                AP_AMT: '0',
                TR_SEQ: '',
                DECLARE_NO: '',
                AP_TAX: '01',
                FOB_YN: 'Y',
                TCO_BUSPARTNER_PK_SHIP: '',
                SHIP_BY_IDNM: '',
                TAC_ABACCTCODE_PK_SHIP: '',
                AC_CDNM_SHIP: '',
                TR_RATE_TAX: '1',
                TAX_EX_RATE: '1',
                CRT_BY: '',
                CRT_DT: '',
                MOD_BY: '',
                MOD_DT: '',
                TCO_ORG_PK: this.user.TCO_ORG_PK > 0 ? this.user.TCO_ORG_PK : this.mstData.TCO_ORG_PK,
                EX_RATE: '1'
            };
            this.$refs.grdControl.Clear();
            this.$refs.grdItem.Clear();
            this.leftclick = false;
        },
        CreateGridLeftHeader() {
            const head1 = [{
                    dataField: "TAC_HGTRH_PK",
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
                    dataField: "INVOICE_NO",
                    caption: this.$t("invoice_no"),
                    width: "auto",
                    allowEditing: false,
                },
                {
                    dataField: "VENDOR_CD",
                    caption: this.$t("vendor_cd"),
                    width: "auto",
                    allowEditing: false,
                },
                {
                    dataField: "VENDOR_NM",
                    caption: this.$t("vendor_nm"),
                    width: "auto",
                    allowEditing: false,
                },
                {
                    dataField: "STORAGE_FAMT",
                    caption: this.$t("total_transaction_amt"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 2)}`;
                    },
                    width: "auto",
                    allowEditing: false,
                },
                {
                    dataField: "STORAGE_AMT",
                    caption: this.$t("total_book_amt"),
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
        CreateGridControlHeader() {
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
        CreateGridItemHeader() {
            /*PK, PO_NO, ITEM_CODE, ITEM_NAME, WH_NAME, AP_UNIT, AP_UPRICE, ACTUAL_QTY, AP_QTY, DIFF_QTY, AP_TRFAMT, AP_TRAMT, DIFF_NET_TR_AMT, DIFF_NET_BK_AMT,
             AC_CD, AC_NM, COST_YN, REMARK, REMARK2, TAC_CRDA_PK, TCO_ITEM_PK, TAC_ABACCTCODE_PK, TIN_WAREHOUSE_PK, MAT_FAMT, MAT_AMT, MAT_UNIT, MAT_PK, TAC_MATTAKEIN_AP_PK, 
             APPO_TYPE, TAC_CINV_AP_PK, IMPVAT_TAX, TAC_ABPL_PK, SEQ_ITEM, TAX_NET_VALUE
            */
            self = this;
            var hItem = [{
                caption: this.$t("item"),
                columns: [{
                        dataField: "PO_NO",
                        caption: this.$t("order_no"),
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
                        dataField: "WH_NAME",
                        caption: this.$t("wh_name"),
                        allowEditing: false,
                        cellTemplate: "popup",
                    },
                    {
                        dataField: "AP_UNIT",
                        caption: this.$t("unit"),
                        allowEditing: true,
                        lookup: {
                            displayExpr: "CODE",
                            valueExpr: "CODE",
                            dataSource: this.cbo_Uom,
                        },
                    },
                    {
                        dataField: "AP_UPRICE",
                        caption: this.$t("uprice"),
                        allowEditing: true,
                        dataType: 'number',
                        formatFloat: 2,
                        setCellValue(newData, value, currentRowData) {
                            newData.AP_UPRICE = value;
                            self.OnEditDtl(newData, value, currentRowData, 'AP_UPRICE')
                        }
                    },
                    {
                        dataField: "AP_QTY",
                        caption: this.$t("invoice_qty"),
                        allowEditing: true,
                        dataType: 'number',
                        formatFloat: 0,
                        setCellValue(newData, value, currentRowData) {
                            newData.AP_QTY = value;
                            self.OnEditDtl(newData, value, currentRowData, 'AP_QTY')
                        }
                    },
                    {
                        dataField: "AP_TRFAMT",
                        caption: this.$t("invoice_net_trans"),
                        allowEditing: true,
                        dataType: 'number',
                        formatFloat: 2,
                        setCellValue(newData, value, currentRowData) {
                            newData.AP_TRFAMT = value;
                            self.OnEditDtl(newData, value, currentRowData, 'AP_TRFAMT')
                        }
                    },
                    {
                        dataField: "AP_TRAMT",
                        caption: this.$t("invoice_net_book"),
                        allowEditing: true,
                        dataType: 'number',
                        formatFloat: self.precision,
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
                        dataField: "AP_COST_YN",
                        caption: this.$t("costing"),
                        allowEditing: true,
                        cellTemplate: "checkbox",
                        cssClass:"cell-align-center",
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
                        dataField: "IMPVAT_TAX",
                        caption: this.$t("vat_rate"),
                        allowEditing: true,
                        lookup: {
                            displayExpr: "NAME",
                            valueExpr: "CODE",
                            dataSource: this.cbo_ApTax,
                        },
                    },
                    {
                        dataField: "TAX_NET_VALUE",
                        caption: this.$t("tax_net_value"),
                        allowEditing: true,
                        dataType: 'number',
                        formatFloat: 2,
                        cssClass: "colColor",
                        setCellValue(newData, value, currentRowData) {
                            newData.ALLOCATE_AP_TRFAMT = value;
                            newData.ALLOCATE_NET_VALUE = value;
                            newData.TAX_NET_VALUE = value;
                            self.OnCal_VAT(newData, value, currentRowData, "TAX_NET_VALUE");
                        }
                    },
                ]
            }];

            var hAllocate = [{
                caption: this.$t("allocate"),
                visible: self.chkAllo == 'Y' ? true : false,
                columns: [{
                    dataField: "ALLOCATE_NET_VALUE",
                    caption: this.$t("allocate_net_value"),
                    allowEditing: true,
                    dataType: 'number',
                    formatFloat: 2,
                    cssClass: "colColor",
                    setCellValue(newData, value, currentRowData) {
                        newData.ALLOCATE_AP_TRFAMT = value;
                        newData.ALLOCATE_NET_VALUE = value;
                        newData.TAX_NET_VALUE = value;
                        self.OnCal_VAT(newData, value, currentRowData, "TAX_NET_VALUE");
                    }
                }, {
                    dataField: "EXP_ALLOCATE_FAMT",
                    caption: this.$t("exp_allocate_famt"),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,
                    setCellValue(newData, value, currentRowData) {
                        self.OnEditDtl_Allocate(newData, value, currentRowData, 'EXP_ALLOCATE_FAMT')
                    }
                }, {
                    dataField: "EXP_ALLOCATE_AMT",
                    caption: this.$t("exp_allocate_amt"),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: self.precision,
                }, {
                    dataField: "ALLOCATE_RATIO",
                    caption: this.$t("allocate_ratio"),
                    allowEditing: false,
                }]
            }];

            var hImport = [{
                caption: this.$t("import"),
                visible: self.chkImportTax == 'Y' ? true : false,
                columns: [{
                    dataField: "IMP_NET_AMT",
                    caption: this.$t("imp_net_amt"),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,
                    cssClass: "colColor"
                }, {
                    dataField: "IMP_TAX",
                    caption: this.$t("imp_tax"),
                    allowEditing: true,
                    lookup: {
                        displayExpr: "NAME",
                        valueExpr: "CODE",
                        dataSource: this.cbo_ApTax,
                    },
                    setCellValue(newData, value, currentRowData) {
                        self.OnEditDtl_Imp(newData, value, currentRowData, 'IMP_TAX')
                    }
                }, {
                    dataField: "IMP_FAMT",
                    caption: this.$t("imp_famt"),
                    allowEditing: true,
                    dataType: 'number',
                    formatFloat: 2,
                    setCellValue(newData, value, currentRowData) {
                        self.OnEditDtl_Imp(newData, value, currentRowData, 'IMP_FAMT')
                    }
                }, {
                    dataField: "IMP_AMT",
                    caption: this.$t("imp_amt"),
                    allowEditing: true,
                    dataType: 'number',
                    formatFloat: self.precision,
                    setCellValue(newData, value, currentRowData) {
                        self.OnEditDtl_Imp(newData, value, currentRowData, 'IMP_AMT')
                    }
                }, {
                    dataField: "RETURN_IMP_TAX",
                    caption: this.$t("return_imp_tax"),
                    allowEditing: false
                }, {
                    dataField: "AC_CD_IMP",
                    caption: this.$t("ac_cd_imp"),
                    allowEditing: false,
                }, {
                    dataField: "AC_NM_IMP",
                    caption: this.$t("ac_nm_imp"),
                    allowEditing: false,
                }, ]
            }]; //TAC_ABACCTCODE_PK_IMP

            var hEct = [{
                caption: this.$t("excise"),
                visible: self.chkExcise == 'Y' ? true : false,
                columns: [{
                    dataField: "ETC_NET_AMT",
                    caption: this.$t("etc_net_amt"),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,
                    cssClass: "colColor"
                }, {
                    dataField: "EXC_TAX",
                    caption: this.$t("exc_tax"),
                    allowEditing: true,
                    lookup: {
                        displayExpr: "NAME",
                        valueExpr: "CODE",
                        dataSource: this.cbo_ApTax,
                    },
                    setCellValue(newData, value, currentRowData) {
                        self.OnEditDtl_Exc(newData, value, currentRowData, 'EXC_TAX')
                    }
                }, {
                    dataField: "EXC_FAMT",
                    caption: this.$t("exc_famt"),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,
                    setCellValue(newData, value, currentRowData) {
                        self.OnEditDtl_Exc(newData, value, currentRowData, 'EXC_FAMT')
                    }
                }, {
                    dataField: "EXC_AMT",
                    caption: this.$t("exc_amt"),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: self.precision,
                    setCellValue(newData, value, currentRowData) {
                        self.OnEditDtl_Exc(newData, value, currentRowData, 'EXC_AMT')
                    }
                }, ]
            }];

            var hEnv = [{
                caption: this.$t("environment"),
                visible: self.chkEnvironment == 'Y' ? true : false,
                columns: [{
                    dataField: "ENVIRONMENT_NET_VALUE",
                    caption: this.$t("environment_net_value"),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,
                    cssClass: "colColor"
                }, {
                    dataField: "ENVIRONMENT_TAX_RATE",
                    caption: this.$t("env_tax_rate"),
                    allowEditing: true,
                    lookup: {
                        displayExpr: "NAME",
                        valueExpr: "CODE",
                        dataSource: this.cbo_ApTax,
                    },
                    setCellValue(newData, value, currentRowData) {
                        self.OnEditDtl_EnvTax(newData, value, currentRowData, 'ENVIRONMENT_TAX_RATE')
                    }
                }, {
                    dataField: "ENVIRONMENT_TAX_FAMT",
                    caption: this.$t("env_tax_famt"),
                    allowEditing: true,
                    dataType: 'number',
                    formatFloat: 2,
                    setCellValue(newData, value, currentRowData) {
                        self.OnEditDtl_EnvTax(newData, value, currentRowData, 'ENVIRONMENT_TAX_FAMT')
                    }
                }, {
                    dataField: "ENVIRONMENT_TAX_AMT",
                    caption: this.$t("env_tax_amt"),
                    allowEditing: true,
                    dataType: 'number',
                    formatFloat: self.precision,
                }, ]
            }];

            var hVat = [{
                caption: this.$t("vat"),
                visible: self.chkVAT == 'Y' ? true : false,
                columns: [{
                    dataField: "VAT_NET_VALUE",
                    caption: this.$t("vat_net_value"),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,
                    cssClass: "colColor"
                }, {
                    dataField: "VAT_TAX",
                    caption: this.$t("vat_tax"),
                    allowEditing: true,
                    lookup: {
                        displayExpr: "NAME",
                        valueExpr: "CODE",
                        dataSource: this.cbo_ApTax,
                    },
                    setCellValue(newData, value, currentRowData) {
                        self.OnEditDtl_VAT(newData, value, currentRowData, 'VAT_TAX')
                    }
                }, {
                    dataField: "IMPVAT_FAMT",
                    caption: this.$t("vat_famt"),
                    allowEditing: true,
                    dataType: 'number',
                    formatFloat: 2,
                    setCellValue(newData, value, currentRowData) {
                        self.OnEditDtl_VAT(newData, value, currentRowData, 'IMPVAT_FAMT')
                    }
                }, {
                    dataField: "IMPVAT_AMT",
                    caption: this.$t("vat_amt"),
                    allowEditing: true,
                    dataType: 'number',
                    formatFloat: self.precision,
                }, {
                    dataField: "VAT_AMT",
                    caption: this.$t("vat_amt"),
                    allowEditing: true,
                    dataType: 'number',
                    formatFloat: self.precision,
                }, {
                    dataField: "VAT_AC_CD",
                    caption: this.$t("vat_accd"),
                    allowEditing: false,
                }, {
                    dataField: "VAT_AC_NM",
                    caption: this.$t("vat_acnm"),
                    allowEditing: false,
                }, {
                    dataField: "VAT_REMARK",
                    caption: this.$t("vat_remark"),
                    allowEditing: true,
                }, {
                    dataField: "VAT_REMARK2",
                    caption: this.$t("vat_remark_local"),
                    allowEditing: true,
                }, ]
            }];

            var hPL = [{
                caption: this.$t("pl"),
                visible: self.chkPL == 'Y' ? true : false,
                columns: [{
                    dataField: "PL_CD",
                    caption: this.$t("pl_cd"),
                    allowEditing: false,
                }, {
                    dataField: "PL_NM",
                    caption: this.$t("pl_nm"),
                    allowEditing: false,
                }, ]
            }];
            return hItem.concat(hAllocate).concat(hImport).concat(hEct).concat(hEnv).concat(hVat).concat(hPL);
            //.concat(head1).concat(head2).concat(head3).concat(head4).concat(head5).concat(head6);

        }
    }
}
/*==================================================================== END export default  ========================================================================================*/
</script><!-- === vng-154 dvg ===-->
<!-- ================================================================= END SCRIPT  ============================================================================================== -->

<style lang="css" scoped>
.colColor {
    background-color: #deb887
}
</style>
