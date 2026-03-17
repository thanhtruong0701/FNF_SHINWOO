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
                                <BaseSelect :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="onChangeCompany1" />
                            </v-col>
                            <v-spacer />
                            <v-col cols="3">
                                <div class='d-flex'>
                                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="leftSearch" />
                                </div>
                            </v-col>
                        </v-row>
                        <v-row dense class='pl-1 pr-1'>
                            <v-col cols="9">
                                <BaseSelect :label="$t('biz_place')" v-model="selectbizPlace" :lstData="bizPlaceListS" item-text="TEXT" item-value="PK" />
                            </v-col>
                            <v-col cols="3">
                                <BaseInput :label="$t('seq')" v-model="txtSearchSeq" @keyPressEnter="leftSearch" />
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
                                <BaseInput :label="$t('invoice_no')" v-model="txtSearchInvoiceNo" @keyPressEnter="leftSearch" />
                            </v-col>
                        </v-row>
                        <v-row dense class='pl-1 pr-1'>
                            <v-col cols="8">
                                <BaseSelect :label="$t('voucher_type')" v-model="selectedSearchVoucher" :lstData="searchVoucherList" item-text="NAME" item-value="CODE" />
                            </v-col>
                            <v-col cols="4">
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
                            <DataGridView ref="grdLeft" :header="grdLeftHeader" sel_procedure="ac_sel_6050020_mst_search" select_mode="Single" :filter_paras="[
                       selectedCompany,  from_date,  to_date,  selectedStatus,  txtSearchSeq,  txtSearchVoucherNo, txtSearchInvoiceNo, searchSuplierPK, selectbizPlace
                    ]" :is_allow_paste="false" :max_height="limitHeight - 30" @cellClickData="onCellClickGridLeft" />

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
                                    <BaseButton icon_type="popup" :btn_text="$t('accounting_slip')" :disabled="isProcessing || mstData.TR_STATUS != '2'" @onclick="$refs.accountSlipDialog.dialogIsShow = true" />
                                    <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="isProcessing" @onclick="onAddNew" />
                                    <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btnStatus || isProcessing" @onclick="onSave" />
                                    <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="(mstData.TR_STATUS != '1' && mstData.TR_STATUS != '3')|| isProcessing" @onclick="onDelete()" />
                                    <BaseButton icon_type="copy" :btn_text="$t('copy')" @onclick="onCopy()" :disabled="isProcessing" />

                                    <BaseButton icon_type="confirm" :btn_text="$t('confirm')" :disabled="mstData.TR_STATUS != '1' || isProcessing" @onclick="onConfirm()" />
                                    <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="mstData.TR_STATUS != '2' || isProcessing" @onclick="onCancel_M()" />
                                    <BaseButton icon_type="replicate" :btn_text="$t('replicate')" :disabled="mstData.TR_STATUS != '3' ||isProcessing" @onclick="onReplicate()" />
                                    <!-- <BaseButton icon_type="btnReportIco" :btn_text="$t('excel')" @onclick="print()" :disabled="isProcessing" /> -->
                                    <BaseButton :icon_type="btnReportIco" :btn_text="btnReportNM" :disabled="isProcessing" @onclick="print()" />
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
                                    <BaseInput :label="$t('seq')" v-model="mstData.TAC_HGTRH_PK" @keyPressEnter="searchMasterSeq(mstData.TAC_HGTRH_PK)" />
                                </v-col>
                            </v-row>
                            <v-row dense class="pl-1 pr-1">
                                <v-col cols="3">
                                    <BaseInput :label="$t('trans_type')" disabled v-model="mstData.TRANS_NAME" mandatory validate-on-blur :rules="validationRule.require" />
                                </v-col>
                                <v-col cols="3">
                                    <BaseInput :label="$t('account_ap')" v-model="mstData.AC_NM" @dblClick="openAccountDialog('ap-account')" :clearable="false">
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
                                    <BaseSelect :label="$t('organization')" v-model="mstData.TCO_ORG_PK" :lstData="orgList" item-text="TEXT" item-value="PK" mandatory validate-on-blur :rules="validationRule.require" />
                                </v-col>
                                <v-col cols="2">
                                    <BaseSelect :label="$t('report_type')" v-model="selectedReportType" :lstData="reportTypeList" item-text="NAME" item-value="CODE" />
                                </v-col>
                            </v-row>
                            <v-row dense class="pl-1 pr-1">
                                <v-col cols="3">
                                    <BaseInput :label="$t('vendor')" v-model="mstData.VENDOR_NM" @dblClick="openPartnerDialog('supplier')" mandatory :clearable="false">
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
                                    <BaseInput :label="$t('delivery')" v-model="mstData.DELIVERY_NM" @dblClick="openPartnerDialog('deli')" :clearable="false">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="openPartnerDialog('deli')">mdi-window-restore</v-icon>
                                                </template>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="mstData.DELIVERY_NM='',mstData.DELIVERY_PK=''">mdi-eraser</v-icon>
                                                </template>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                                <v-col cols="3">
                                    <BaseInput :label="$t('paid_to')" v-model="mstData.PAYTO_NM" @dblClick="openPartnerDialog('paidto')" :clearable="false">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="openPartnerDialog('paidto')">mdi-window-restore</v-icon>
                                                </template>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="mstData.PAYTO_NM='',mstData.PAYTO_PK=''">mdi-eraser</v-icon>
                                                </template>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                            </v-row>
                            <v-row dense class="pl-1 pr-1">
                                <v-col cols="6">
                                    <BaseInput :label="$t('description')" v-model="mstData.DESCRIPTION" mandatory />
                                </v-col>
                                <v-col cols="6">
                                    <BaseInput :label="$t('description_local')" v-model="mstData.DESCRIPTION_LOCAL" mandatory />
                                </v-col>
                            </v-row>
                            <v-row dense class="pl-1 pr-1">
                                <v-col cols="1">
                                    <BaseSelect :label="$t('tr_ccy')" v-model="mstData.TR_CCY" :lstData="transCCYList" item-text="CODE" item-value="CODE" mandatory />
                                </v-col>
                                <v-col cols="1">
                                    <BaseInput :label="$t('trans_ex_rate')" v-model="mstData.TR_RATE" :clearable="false" number @keyPressEnter="OnTrCcyAmount" />
                                </v-col>
                                <v-col cols="1">
                                    <BaseSelect :label="$t('vat_rate')" v-model="mstData.VAT_RATE" :lstData="vatList" item-text="NAME" item-value="CODE" mandatory />
                                </v-col>
                                <v-col cols="1">
                                    <BaseDatePicker default :label="$t('invoice_date')" v-model="mstData.INVOICE_DATE" mandatory :clearable="false" />
                                </v-col>
                                <v-col cols="1">
                                    <BaseInput :label="$t('invoice_no')" v-model="mstData.INVOICE_NO" />
                                </v-col>

                                <v-col cols="1">
                                    <BaseInput :label="$t('serial_no')" v-model="mstData.SERIAL_NO" />
                                </v-col>
                                <v-col cols="1">
                                    <BaseInput :label="$t('declare_no')" v-model="mstData.DECLARE_NO" />
                                </v-col>
                                <v-col cols="1">
                                    <BaseDatePicker default :label="$t('takein_date')" v-model="mstData.TAKEIN_DATE"/>
                                </v-col>
                                <v-col cols="1">
                                    <BaseInput default :label="$t('duedt_exp')" v-model="mstData.MAT_DUEDT_EXP"/>
                                </v-col>
                                <v-col cols="1">
                                    <BaseDatePicker default :label="$t('due_date')" v-model="mstData.DUE_DATE" />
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
                                            <v-col cols="2" class="py-2">
                                                <BaseInput ref="txtCUSTOM_NAME" :label="$t('vat_custom_office')" v-model="mstData.CUSTOM_NAME" :clearable="false" @dblClick="openPartnerDialog('vat_custom_office')" />
                                            </v-col>
                                            <v-col cols="2" class="py-2">
                                                <BaseInput :label="$t('crt_by')" v-model="mstData.CRT_BY" :clearable="false" />
                                            </v-col>
                                            <v-col cols="1" class="py-2">
                                                <BaseInput :label="$t('crt_dt')" v-model="mstData.CRT_DT" :clearable="false" />
                                            </v-col>
                                            <v-col cols="2" class="py-2">
                                                <BaseInput :label="$t('mod_by')" v-model="mstData.MOD_BY" :clearable="false" />
                                            </v-col>
                                            <v-col cols="1" class="py-2">
                                                <BaseInput :label="$t('mod_dt')" v-model="mstData.MOD_DT" :clearable="false" />
                                            </v-col>
                                            <v-col cols="1" class="py-2">
                                                <BaseInput :label="$t('vat_ccy')" v-model="txtVatCCY" :clearable="false" />
                                            </v-col>
                                            <v-col cols="1" class="py-2">
                                                <BaseInput :label="$t('vat_ex_rate')" v-model="mstData.VAT_EX_RATE" :clearable="false" number />
                                            </v-col>
                                            <v-col cols="1" class="py-2">
                                                <BaseInput :label="$t('book_ccy')" v-model="txtBookCCY" :clearable="false" />
                                            </v-col>
                                            <v-col cols="1" class="py-2">
                                                <BaseInput :label="$t('book_ex_rate')" v-model="mstData.BK_RATE" :clearable="false" number />
                                            </v-col>
                                        </v-row>
                                    </span>
                                </v-col>
                            </v-row>
                        </v-card>
                    </v-form>
                </v-col>
            </v-row>
            <v-row dense>
                <v-col cols="3">
                    <v-btn-toggle dense mandatory :color="currentTheme" v-model="selectedTab">
                        <v-btn value="tabControl">{{ $t("control") }}</v-btn>
                        <v-btn value="tabItem">{{ $t("item") }}</v-btn>
                    </v-btn-toggle>
                </v-col>
                <v-col cols="5">
                    <span v-show="selectedTab == 'tabItem'">
                        <div class="d-flex"> &nbsp;
                            <BaseCheckbox v-model="chkAllo" :label="$t('show_allo')" true-value="Y" false-value="N" /> &nbsp;
                            <BaseCheckbox v-model="chkVAT" :label="$t('show_vat')" true-value="Y" false-value="N" /> &nbsp;
                            <BaseCheckbox v-model="chkPL" :label="$t('show_pl')" true-value="Y" false-value="N" /> &nbsp;
                            <BaseCheckbox v-model="chkCost" :label="$t('cost')" true-value="Y" false-value="N" /> &nbsp;
                        </div>
                    </span>
                </v-col>
                <v-col cols="1">
                    <span v-show="selectedTab == 'tabItem'">
                        <BaseSelect :label="$t('data_source')" v-model="lstGetData" :lstData="getDataList" item-text="NAME" item-value="CODE" />
                    </span>
                </v-col>
                <v-col cols="3">
                    <div class="d-flex">
                        <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="isProcessing" @onclick="onAddNewD()" />
                        <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btnStatus || isProcessing" @onclick="onSaveD()" />
                        <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="  (mstData.TR_STATUS != '2' && mstData.TR_STATUS != '1') || isProcessing" @onclick="onDeleteD()" />
                    </div>
                </v-col>
            </v-row>
            <v-row dense>
                <v-col cols="12">
                    <v-row dense class="pl-1 pr-1" v-show="selectedTab == 'tabItem'">

                        <v-col cols="3" class="py-0"></v-col>
                        <v-col cols="1" class="py-0">
                            {{total_rows}}
                        </v-col>
                        <v-col cols="1">
                            <BaseInput :label="$t('trans_amt')" v-model="txt_total_trans" number />
                        </v-col>
                        <v-col cols="1">
                            <BaseInput :label="$t('book_amt')" v-model="txt_total_books" number />
                        </v-col>
                        <v-col cols="1">
                            <BaseInput :label="$t('trans_vat_amt')" v-model="txt_total_trans_vat" number />
                        </v-col>
                        <v-col cols="1">
                            <BaseInput :label="$t('book_vat_amt')" v-model="txt_total_books_vat" number />
                        </v-col>
                        <v-col cols="1">
                            <BaseInput :label="$t('total_trans')" v-model="txt_total_amt_trans" number />
                        </v-col>
                        <v-col cols="1">
                            <BaseInput :label="$t('total_book')" v-model="txt_total_amt_books" number />
                        </v-col>
                    </v-row>
                    <v-row dense class="pl-1 pr-1">
                        <v-col cols="12" v-show="selectedTab == 'tabControl'">
                            <DataGridView ref="grdControl" :header="grdControlHeader" sel_procedure="ac_sel_6050020_control_item" upd_procedure="ac_upd_6050020_control_item" select_mode="Single" :update_paras="[
                                'PK' ,
                                'TAC_ABITEM_PK',
                                'IN_TYPE',
                                'DATA_TYPE',
                                'ITEM',
                                'TAC_CRDA_PK',
                                'ITEM_TABLE_PK',
                                'TABLE_NM'
                              ]" :filter_paras="[this.mstData.PK]" :is_allow_paste="false" :max_height="limitHeight * 0.7" @cellDblClick="cellDblClickControl" />
                        </v-col>
                        <v-col cols="12" v-show="selectedTab == 'tabItem'" class="overflow-y-hidden overflow-x-hidden">
                            <DataGridView ref="grdItem" :header="grdItemHeader" sel_procedure="ac_sel_6050020_item" upd_procedure="ac_upd_6050020_item" select_mode="Single" :update_paras="[
                        'PK', 'ORDER_NO', 'UOM', 'UNIT_PRICE', 'ACTUAL_QTY',                     
                        'INVOICE_QTY', 'TR_NET_AMT', 'BK_NET_AMT', 'AP_COST_YN',                  
                        'DESCRIPTION', 'DESCRIPTION_LOCAL', 'VAT_DESCRIPTION',                      
                        'VAT_DESCRIPTION_LOCAL', 'TAC_CRDA_PK', 'TCO_ITEM_PK',                 
                        'TAC_ABACCTCODE_PK', 'EXP_ALLOCATE_FAMT', 'EXP_ALLOCATE_AMT',
                        'RATIO_RATE', 'TAC_ABACCTCODE_PK_VAT', 'TIN_WAREHOUSE_PK',            
                        'MAT_FAMT', 'MAT_AMT', 'MAT_UNIT', 'MAT_PK',                      
                        'TAC_MATTAKEIN_AP_PK', 'TAC_CRDAD_OTHER_PK',          
                        'VAT_RATE', 'TAC_ABPL_PK', 'TR_VAT_AMT', 'BK_VAT_AMT',
                        'TAX_VAT_AMT'                 
                      ]" :filter_paras="[this.mstData.PK]" :is_allow_paste="false" :max_height="limitHeight * 0.6" @row-updated='onChangGrid' @openpopup="cellDblClickItem" @onCellPrepared="onCellPreparedItem" @setDataSource="leftclick = false" />
                        </v-col>
                    </v-row>
                </v-col>
            </v-row>
        </v-col>
    </v-row>

    <account-dialog ref="accountDialog" :multiSelectMode="multiSelectMode" @returnAccountInfo="mappingAccount"></account-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner" :AcntType="true"></partner-dialog>
    <cost-center-dialog ref="refPLCenter" :companyPK="mstData.TCO_COMPANY_PK" @returnData="callBackPLCenter"></cost-center-dialog>
    <!-- <dynamic-dialog ref="refDynamicDialog" :companyPK="mstData.TCO_COMPANY_PK" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" :multiSelectMode="multiSelectMode" @returnData="callBackDynamicDialog"></dynamic-dialog> -->
    <dynamic-dialog ref="refDynamicDialog" :companyPK="mstData.TCO_COMPANY_PK" :header="dynamicHeader" :listLabel="selectedTab=='tabItem'?listLabel:'item_group'" :listData="selectedTab =='tabItem'?listData:[]" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" :multiSelectMode="multiSelectMode" @returnData="callBackDynamicDialog"></dynamic-dialog>
    <confirm-dialog ref="refConfirmDialog" @onConfirm="confirmMaster"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <free-item-ei-dialog ref="itemInfoDialog" @callBackData="onSelectItemInfo"></free-item-ei-dialog>
    <!-- <warehouse-dialog ref="warehouseDialog" @callBackData="onGetDataWH"></warehouse-dialog> -->
    <account-slip-dialog ref="accountSlipDialog" :seqArray="[]" :currentSeq="mstData.TAC_HGTRH_PK" />
    <warehouse-acc-dialog ref="warehouseDialog" :companyPK="mstData.TCO_COMPANY_PK" :multiSelectMode="false" @callBackData="onGetDataWH"></warehouse-acc-dialog>
    <get-apother-dialog ref="refGetAPOtherDialog" :vendorPK="this.mstData.VENDOR_PK" :vendorNM="this.mstData.VENDOR_NM" @callBackData="callBackDynamicDialog"></get-apother-dialog>
</v-container>
</template>

<script>
import WarehouseAccDialog from '@/components/dialog/WarehouseAccDialog';
import GetAPOther from "@/components/dialog/GetAPOther";
import FreeItemEIDialog from "@/components/dialog/FreeItemEiDialog";
import moment from "moment";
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
        AlertDialog: () => import("@/components/dialog/AlertDialog"),
        WarehouseDialog: () => import("@/components/dialog/WarehouseDialog"),
        'get-apother-dialog': GetAPOther,
        'free-item-ei-dialog': FreeItemEIDialog,
        WarehouseAccDialog,
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog")
    },
    data: () => ({
        chkAllo: "N",
        chkVAT: "N",
        chkPL: "N",
        chkCost: "N",
        chkGetStock: "N",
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
        txtSearchInvoiceNo: "",
        txtSearchVoucherNo: "",
        txtSearchSeq: "",
        selectedStatus: "1",
        leftCols: 3,
        ctlCols: 0,
        showLeft: true,
        showCtl: false,
        companyList: [],
        selectedCompany: "",
        voucherList: [],
        orgList: [],
        languageList: [],
        txtBookExRate: "",
        selectedReportType: "",
        txtBookCCY: "",
        reportTypeList: [],
        from_date: "",
        to_date: "",
        exchangeRateList: [],
        selectedRow: null,
        partnerDialogType: "",
        vatList: [],
        mstParas: [],
        itemClickRow: "",
        getDataList: [],
        lstGetData: 'ED',
        total_rows: "",
        txt_total_trans: "0",
        txt_total_books: "0",
        bizPlaceList: [],
        bizPlaceListS: [],
        txt_total_books_vat: "",
        txt_total_trans_vat: "",
        txt_total_amt_books: "",
        txt_total_amt_trans: "",

        //show
        showContract: false,
        _getAutoYn: "N",
        selectbizPlace: "",
        myIcon: "down",
        btnIconType: "skip_prev",
        leftclick: true,

        btnReportIco: "excel",
        btnReportNM: "excel",
    }),

    watch: {
        selectedReportType(val) {
            if (val) {
                const reportInfo = this.reportTypeList.find(x => x.CODE == this.selectedReportType);
                let reportType = (reportInfo.VAL8 == '' || reportInfo.VAL8 == 'null' || reportInfo.VAL8 == null ? '.xlsx' : reportInfo.VAL8); // report type
                this.btnReportIco = reportType == '.pdf' ? 'pdf' : 'excel';
                this.btnReportNM = reportType == '.pdf' ? this.$t('pdf') : this.$t('excel');
            }
        },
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
        txt_total_books_vat(val) {},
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
        "mstData.AUTO_YN"(val) {
            if (val == "Y") {
                if (this.mstData.TR_STATUS == "N") {
                    this.mstData.VOUCHER_NO = "";
                }
            }
        },
        "mstData.VAT_RATE"(val) {
            var data_list = this.$refs.grdItem.getDataSource();
            for (let i = 0; i < data_list.length; i++) {
                var row;
                row = data_list[i];
                row.VAT_RATE = val;
                row._rowstatus = (row._rowstatus != 'i' ? 'u' : 'i');
                const l_vat = this.vatList.find(x => x.CODE == row.VAT_RATE);
                var l_val_3 = l_vat.VAL3;

                if (row.VAT_RATE == "NO" || row.VAT_RATE == "NONE") {
                    row.TR_VAT_AMT = "";
                    row.BK_VAT_AMT = "";
                    row.TAX_VAT_AMT = "";
                } else if (row.VAT_RATE == "0") {
                    row.TR_VAT_AMT = 0;
                    row.BK_VAT_AMT = 0;
                    row.TAX_VAT_AMT = 0;
                } else {

                    // row.TR_VAT_AMT = Math.round(
                    //     (parseInt(Number(row.VAT_RATE)) / 100) * Number(row.CALCULATE_TAX_NET_VAT),
                    //     2
                    // );
                    row.TR_VAT_AMT = Math.round(
                        (parseInt(Number(l_val_3)) / 100) * Number(row.CALCULATE_TAX_NET_VAT),
                        2
                    );
                    row.BK_VAT_AMT = Math.round(
                        Number(row.TR_VAT_AMT) *
                        Number((this.mstData.TR_RATE / self.txtBookExRate)),
                        self.precision
                    );
                    row.TAX_VAT_AMT = Math.round(
                        Number(row.TR_VAT_AMT) * Number((this.mstData.TR_RATE / self.txtVatExRate)),
                        self.precision
                    );

                }

            }
        },
        from_date(val) {
            if (val) {
                this.leftSearch();
            }
        },
        selectedStatus(val) {
            this.leftSearch();
        },
        chkAllo() {
            this.$refs.grdItem.reRender();
        },
        chkVAT() {
            this.$refs.grdItem.reRender();
        },
        chkPL() {
            this.$refs.grdItem.reRender();
        },
        async "mstData.TCO_COMPANY_PK"(val) {
            if (!val) {
                this.orgList = await this._getOrg(val);
            }
            this.getBizPlaceList();
        },
        "mstData.PARTNER_NAME"(val) {
            if (!val) {
                this.mstData.VENDOR_PK = "";
            }
        },
        async "mstData.TR_CCY"(val) {
            if (this.leftclick == false) {
                this.mstData.TR_RATE = await this._getExchangeRate(
                    this.mstData.TR_DATE,
                    this.mstData.TCO_COMPANY_PK,
                    val
                );
                this.OnTrCcyAmount();
            }
        },
        "mstData.TR_STATUS"(val) {
            if (val == "0" || val == "2" || val == "3") {
                this.btnStatus = true;
            } else {
                this.btnStatus = false;
            } 
        },
        async "mstData.MAT_DUEDT_EXP"(val) {
            if (val) {
                this.mstData.DUE_DATE  = moment(this.mstData.TAKEIN_DATE).add(this.mstData.MAT_DUEDT_EXP, 'days').format("YYYYMMDD");
            }
        },
        async "mstData.DUE_DATE"(val) {
            if (val) {
                this.mstData.MAT_DUEDT_EXP = this._getDiffBetweenDateTime(this.mstData.TAKEIN_DATE, val);
            }
        }
    },
    async created() {
        // this.companyList = await this._getCompanyByUser(this.user.PK);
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
                "ACCR0110",
                "ACBG0040",
                "EACAB007",
                "ACJS0030",
                "EACAB004"
            ], //ACCR0110 "APVATRATE"
            this.selectedCompany
        );
        this.transCCYList = commoncode[0];
        let vatList = await this._getCommonCode('EACAB038', ''); //commoncode[1];
        this.txtVatCCY = vatList.length > 0 ? vatList[0].CODE : '';
        this.languageList = commoncode[2];
        //this.reportTypeList = commoncode[3];
        this.reportTypeList = commoncode[8];
        //this.selectedReportType = this.reportTypeList[0].CODE;
        //this.statusList = commoncode[4];
        //this.vatList = commoncode[5];
        //no fl company
        const result_status = await this._getCommonCode('ACBG0010', '');
        this.statusList = result_status;
        this.selectedStatus = "1";

        const result_report = await this._getCommonCode('ACJS0030', '');
        this.reportTypeList = result_report;
        this.reportTypeList.forEach((e) => {
            if (e.DEF_YN == "Y") {
                this.selectedReportType = e.CODE;
            }
        });

        const result_vatlst = await this._getCommonCode('ACCR0110', '');
        this.vatList = result_vatlst;
        this.vatList.forEach((e) => {
            if (e.DEF_YN == "Y") {
                this.mstData.VAT_RATE = e.CODE;
            }
        });

        //

        const result = commoncode[6];
        this.getDataList = commoncode[7];
        this.lstGetData = 'ED';
        result.forEach((e) => {
            if (e.DEF_YN == "Y") {
                self.txtBookCCY = e.CODE;
                self.precision = e.VAL3;
                self.mstData.TR_CCY = e.CODE;
            }
        });
        this.mstData.TR_RATE = await this._getExchangeRate(
            this.to_date,
            this.selectedCompany,
            self.mstData.TR_CCY
        );
        this.statusList.push({
            CODE: "",
            NAME: this.$t("all")
        });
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
        this.orgList = await this._getOrg(this.selectedCompany);

        this.mstData.TR_CCY = self.mstData.TR_CCY;
        this.txtBookExRate = await this._getExchangeRate(
            this.to_date,
            this.selectedCompany,
            this.txtBookCCY
        );
        // voucher YN EACAB004
        var get_auto = "",
            arr_auto = commoncode[9];
        for (var i = 0; i < arr_auto.length; i++) {

            if (arr_auto[i].DEF_YN == 'Y') {
                get_auto = arr_auto[i].CODE;
                this.mstData.AUTO_YN = arr_auto[i].CODE;
                this._getAutoYn = arr_auto[i].CODE;
            }
        }
        if (get_auto == "") {
            this.mstData.AUTO_YN = "N";
            this._getAutoYn = "N";
        }
        this.initPara();
        this.initMasterData();
        this.getBizPlaceList();
    },
    computed: {
        rightCols() {
            return 12 - this.leftCols;
        },
        grdLeftHeader() {
            self = this;
            const head1 = [{
                    dataField: "TAC_HGTRH_PK",
                    caption: this.$t("seq"),
                    width: "auto",
                    allowEditing: false,
                },
                {
                    dataField: "VOUCHER_NO",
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
            let head = [];
            let head1 = [];
            let head2 = [];
            let head3 = [];
            head = [{
                    dataField: "ORDER_NO",
                    caption: this.$t("order_no"),
                    allowEditing: true,
                },
                {
                    dataField: "ITEM_CODE",
                    caption: this.$t("item_code"),
                    cellTemplate: "popup",
                    allowEditing: false,
                },
                {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name"),
                    cellTemplate: "popup",
                    allowEditing: false,
                },
                {
                    dataField: "WAREHOUSE",
                    caption: this.$t("warehouse"),
                    cellTemplate: "popup",
                    allowEditing: false,
                },
                {
                    dataField: "UOM",
                    caption: this.$t("unit"),
                    lookup: {
                        displayExpr: "NAME",
                        valueExpr: "CODE",
                        dataSource: this.uomList,
                    },
                },
                {
                    dataField: "UNIT_PRICE",
                    caption: this.$t("unit_price"),
                    dataType: 'number',
                    formatFloat: 2,
                    setCellValue: function (newData, value, currentRowData) {
                        newData.UNIT_PRICE = value;
                        newData.DIFF_QTY = Number(currentRowData.ACTUAL_QTY) - Number(currentRowData.INVOICE_QTY);

                        newData.TR_DIFF_NET_AMT =
                            Number(newData.DIFF_QTY) * Number(newData.UNIT_PRICE);
                        newData.BK_DIFF_NET_AMT =
                            Number(newData.TR_DIFF_NET_AMT) *
                            (self.mstData.TR_RATE / self.mstData.BK_RATE);

                        newData.TR_NET_AMT =
                            Number(newData.INVOICE_QTY) * Number(newData.UNIT_PRICE);
                        newData.BK_NET_AMT =
                            Number(newData.TR_NET_AMT) *
                            Number((self.mstData.TR_RATE / self.mstData.BK_RATE));

                        newData.CALCULATE_TAX_NET_VAT =
                            Number(newData.TR_NET_AMT) * Number(self.mstData.TR_RATE / self.txtVatExRate);
                        newData.TR_VAT_AMT = Math.round(
                            (parseInt(Number(currentRowData.VAT_RATE)) / 100) * Number(newData.TR_NET_AMT),
                            2
                        );
                        newData.BK_VAT_AMT = Math.round(
                            Number(newData.TR_VAT_AMT) *
                            Number((self.mstData.TR_RATE / self.mstData.BK_RATE)),
                            self.precision
                        );
                        newData.TAX_VAT_AMT = Math.round(
                            Number(newData.TR_VAT_AMT) * Number((self.mstData.TR_RATE / self.txtVatExRate)),
                            self.precision
                        );
                    },
                },
                {
                    dataField: "ACTUAL_QTY",
                    caption: this.$t("actual_qty"),
                    dataType: 'number',
                    formatFloat: 2,
                    setCellValue: function (newData, value, currentRowData) {
                        newData.ACTUAL_QTY = value;
                        newData.INVOICE_QTY = (Number(currentRowData.INVOICE_QTY) != 0) ? currentRowData.INVOICE_QTY : value;
                        newData.DIFF_QTY = newData.ACTUAL_QTY - newData.INVOICE_QTY;
                    },
                },
                {
                    dataField: "INVOICE_QTY",
                    caption: this.$t("invoice_qty"),
                    dataType: 'number',
                    formatFloat: 2,
                    setCellValue: function (newData, value, currentRowData) {
                        newData.INVOICE_QTY = value;
                        newData.DIFF_QTY =
                            Number(currentRowData.ACTUAL_QTY) - Number(newData.INVOICE_QTY);

                        newData.TR_DIFF_NET_AMT =
                            Number(newData.DIFF_QTY) * Number(currentRowData.UNIT_PRICE);
                        newData.BK_DIFF_NET_AMT =
                            Number(newData.TR_DIFF_NET_AMT) *
                            (self.mstData.TR_RATE / self.mstData.BK_RATE);

                        newData.TR_NET_AMT =
                            Number(newData.INVOICE_QTY) * Number(currentRowData.UNIT_PRICE);
                        newData.BK_NET_AMT =
                            newData.TR_NET_AMT *
                            (self.mstData.TR_RATE / self.mstData.BK_RATE);

                        newData.CALCULATE_TAX_NET_VAT =
                            Number(newData.TR_NET_AMT) * (self.mstData.TR_RATE / self.txtVatExRate);
                        newData.TR_VAT_AMT = Math.round(
                            (Number(currentRowData.VAT_RATE) / 100) * Number(newData.TR_NET_AMT),
                            2
                        );
                        newData.BK_VAT_AMT = Math.round(
                            Number(newData.TR_VAT_AMT) *
                            Number((self.mstData.TR_RATE / self.mstData.BK_RATE)),
                            self.precision
                        );
                        newData.TAX_VAT_AMT = Math.round(
                            Number(newData.TR_VAT_AMT) * Number((self.mstData.TR_RATE / self.txtVatExRate)),
                            self.precision
                        );
                    },
                },
                {
                    dataField: "DIFF_QTY",
                    caption: this.$t("different_qty"),
                    dataType: 'number',
                    formatFloat: 2,
                    allowEditing: false,
                },
                {
                    dataField: "TR_NET_AMT",
                    caption: this.$t("trans_net_amt"),
                    dataType: 'number',
                    formatFloat: 2,
                    setCellValue: function (newData, value, currentRowData) {

                        newData.TR_NET_AMT = Number(value);

                        newData.BK_NET_AMT = Number(newData.TR_NET_AMT) * Number((self.mstData.TR_RATE / self.mstData.BK_RATE));

                        newData.CALCULATE_TAX_NET_VAT = Number(newData.TR_NET_AMT) * Number((self.mstData.TR_RATE / self.txtVatExRate));
                        newData.TR_VAT_AMT = Math.round((Number(currentRowData.VAT_RATE) / 100) * Number(newData.TR_NET_AMT), 2);
                        newData.BK_VAT_AMT = Math.round(Number(newData.TR_VAT_AMT) * Number((self.mstData.TR_RATE / self.mstData.BK_RATE)), self.precision);
                        newData.TAX_VAT_AMT = Math.round(Number(newData.TR_VAT_AMT) * Number((self.mstData.TR_RATE / self.txtVatExRate)), self.precision);
                    },
                },
                {
                    dataField: "BK_NET_AMT",
                    caption: this.$t("book_net_amt"),
                    dataType: 'number',
                    formatFloat: 0,

                },
                {
                    dataField: "TR_DIFF_NET_AMT",
                    caption: this.$t("trans_diff_net_amt"),
                    dataType: 'number',
                    formatFloat: 2,
                    allowEditing: false,
                },
                {
                    dataField: "BK_DIFF_NET_AMT",
                    caption: this.$t("book_diff_net_amt"),
                    dataType: 'number',
                    formatFloat: 0,
                    allowEditing: false,
                },
                {
                    dataField: "AC_CD",
                    caption: this.$t("account_code"),
                    allowEditing: false,
                    cellTemplate: "popup",
                },
                {
                    dataField: "AC_NM",
                    caption: this.$t("account_name"),
                    allowEditing: false,
                    cellTemplate: "popup",
                },
                {
                    dataField: "AP_COST_YN",
                    caption: this.$t("costing"),
                    cellTemplate: "checkbox",
                },
                {
                    dataField: "DESCRIPTION",
                    caption: this.$t("description"),
                },
                {
                    dataField: "DESCRIPTION_LOCAL",
                    caption: this.$t("description_local"),
                },
            ];
            if (this.chkAllo == "Y") {
                head1 = [{
                        dataField: "EXP_ALLOCATE_FAMT",
                        caption: this.$t("allo_trans_amt"),
                        dataType: 'number',
                        formatFloat: 0,
                        allowEditing: true,
                    },
                    {
                        dataField: "EXP_ALLOCATE_AMT",
                        caption: this.$t("allo_books_amt"),
                        dataType: 'number',
                        formatFloat: 0,
                        allowEditing: true,
                    },
                    {
                        dataField: "RATIO_RATE",
                        caption: this.$t("ratio_rate"),
                        allowEditing: true,
                    }
                ];
            }
            if (this.chkVAT == "Y") {
                head2 = [{
                        dataField: "VAT_RATE",
                        caption: this.$t("vat_rate"),
                        lookup: {
                            displayExpr: "NAME",
                            valueExpr: "CODE",
                            dataSource: this.vatList,
                        },
                        setCellValue: function (newData, value, currentRowData) {
                            newData.VAT_RATE = value;
                            const l_vat = self.vatList.find(x => x.CODE == value);
                            var l_val_3 = l_vat.VAL3;
                            newData.TR_VAT_AMT = Math.round(Number(l_val_3) / 100 * currentRowData.TR_NET_AMT, 2);
                            newData.BK_VAT_AMT = Math.round(newData.TR_VAT_AMT * Number((self.mstData.TR_RATE / self.mstData.BK_RATE)), self.precision);
                            newData.TAX_VAT_AMT = Math.round(newData.TR_VAT_AMT * Number((self.mstData.TR_RATE / self.txtVatExRate)), self.precision);
                        },
                    },
                    {
                        dataField: "TR_VAT_AMT",
                        caption: this.$t("tr_vat_amt"),
                        dataType: 'number',
                        formatFloat: 2,
                        allowEditing: true,
                    },
                    {
                        dataField: "BK_VAT_AMT",
                        caption: this.$t("bk_vat_amt"),
                        dataType: 'number',
                        formatFloat: 0,
                        allowEditing: true,
                    },
                    {
                        dataField: "VAT_AC_CD",
                        caption: this.$t("vat_account_code"),
                        allowEditing: false,
                        cellTemplate: "popup",
                    },
                    {
                        dataField: "VAT_AC_NM",
                        caption: this.$t("vat_account_name"),
                        allowEditing: false,
                    },
                    {
                        dataField: "VAT_DESCRIPTION",
                        caption: this.$t("vat_description"),
                    },
                    {
                        dataField: "VAT_DESCRIPTION_LOCAL",
                        caption: this.$t("vat_description_local"),
                    },
                ];
            }
            if (this.chkPL == "Y") {
                head3 = [{
                        dataField: "PL_CD",
                        caption: this.$t("pl_cd"),
                        allowEditing: false,
                        cellTemplate: "popup",
                    },
                    {
                        dataField: "PL_NM",
                        caption: this.$t("pl_nm"),
                        allowEditing: false,
                    },
                ];
            }

            // return head1;
            return head.concat(head1).concat(head2).concat(head3);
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
                if (this.chkGetStock === "N" && this.chkCost === "N") {
                    if (this.lstGetData === "ED") {
                        this.$refs.grdItem.addRowStruct({
                            PK: "",
                            ITEM_CODE: '',
                            ITEM_NAME: '',
                            TCO_ITEM_PK: '',
                            DESCRIPTION: this.mstData.DESCRIPTION, //e.REMARK,
                            DESCRIPTION_LOCAL: this.mstData.DESCRIPTION_LOCAL, //e.REMARK2,
                            AC_CD: '',
                            AC_NM: '',
                            TAC_ABACCTCODE_PK: '',
                            VAT_AC_CD: '',
                            VAT_AC_NM: '',
                            TR_VAT_AMT: 0,
                            BK_VAT_AMT: 0,
                            TAC_ABACCTCODE_PK_VAT: '',
                            TAC_CRDA_PK: this.mstData.PK,
                            VAT_RATE: this.mstData.VAT_RATE,
                            AP_COST_YN: this.chkCost,
                            UOM: '',
                            UNIT_PRICE: '',
                            ACTUAL_QTY: '',
                            INVOICE_QTY: '',
                            DIFF_QTY: '',
                            TR_NET_AMT: '',
                            BK_NET_AMT: '',
                            TAC_ABPL_PK: '',
                            ORDER_NO: '',
                            PL_CD: '',
                            PL_NM: '',
                            TIN_WAREHOUSE_PK: '',
                            WAREHOUSE: '',
                            TAC_CRDAD_OTHER_PK: ''

                        });

                    } else if (this.lstGetData == "OAP") {
                        this.autoSearch = true;
                        this.multiSelectMode = true;
                        this.$refs.refGetAPOtherDialog.dialogIsShow = true;
                    }
                } else {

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
                    // console.log('this.lstGetData : '+this.lstGetData) ;  
                }
            }

        },
        onSaveD() {
            if (this.mstData.TR_STATUS == "N") {
                onSave();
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
                if (this.$refs.grdItem.getDataSource()[i].AP_COST_YN == "Y" && (this.$refs.grdItem.getDataSource()[i].TIN_WAREHOUSE_PK == '' ||
                        this.$refs.grdItem.getDataSource()[i].TIN_WAREHOUSE_PK == null)) {

                    return this.showNotification(
                        "warning",
                        this.$t("please_input_wh"),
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
            if (this.selectedTab == "tabControl") {
                this.$refs.grdControl.deleteRows();
            } else if (this.selectedTab == "tabItem") {
                this.$refs.grdItem.deleteRows();
                this.On_Sum();
            }
        },
        cellDblClickItem(row) {
            this.itemClickRow = row;
            this.selectedRow = row;
            //console.log('vng-154-dvg^_^: > file: 6050020.vue > line 1246 > cellDblClickItem >  this.selectedRow', this.selectedRow);
            this.multiSelectMode = false;
            if (
                row.column.dataField == "AC_CD" ||
                row.column.dataField == "VAT_AC_CD"
            ) {
                this.action = 'popup_grid';
                this.$refs.accountDialog.dialogIsShow = true;
            } else if (row.column.dataField == "PL_CD") {
                this.$refs.refPLCenter.dialogIsShow = true;
            } else if (row.column.dataField == "ITEM_CODE" || row.column.dataField == "ITEM_NAME") {
                // this.$refs.itemInfoDialog.dialogIsShow = true;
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
            } else if (row.column.dataField == "WAREHOUSE") {
                this.$refs.warehouseDialog.dialogIsShow = true;
            }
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
                "VOUCHER_NO",
                "VOUCHER_TYPE",
                "TR_DATE",
                "VENDOR_PK",
                "DELIVERY_PK",
                "AP_PK",
                "PAYTO_PK",
                "BK_RATE",
                "TR_CCY",
                "TR_RATE",
                "VAT_EX_RATE",
                "TAC_ABACCTCODE_PK",
                "DESCRIPTION",
                "DESCRIPTION_LOCAL",
                "TAC_ABTRTYPE_PK",
                "CUSTOM_PK",
                "TAKEIN_DATE",
                "MAT_DUEDT_EXP",
                "DUE_DATE",
                "INVOICE_DATE",
                "INVOICE_NO",
                "SERIAL_NO",
                "DECLARE_NO",
                "AUTO_YN",
                "VAT_RATE",
                "TCO_BUSPLACE_PK"
            ];
        },
        initMasterData() {
            this.mstData = {
                _rowstatus: "i",
                PK: "",
                TAC_HGTRH_PK: "",
                CRT_BY: "",
                CRT_DT: "",
                MOD_BY: "",
                MOD_DT: "",
                DESCRIPTION: "",
                DESCRIPTION_LOCAL: "",
                DESCRIPTION_FOREIGN: "",
                TR_ENCLOSE: "",
                TCO_ORG_PK: this.user.TCO_ORG_PK > 0 ?
                    this.user.TCO_ORG_PK : this.mstData.TCO_ORG_PK,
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
                AUTO_YN: this._getAutoYn,
                TRANS_NAME: this.initParaList.length ?
                    this.initParaList[0].TR_TYPE + " - " + this.initParaList[0].TR_TPNM : "",
                TAC_ABTRTYPE_PK: this.initParaList.length ?
                    this.initParaList[0].PK : "",
                TR_STATUS: "N",
                VOUCHER_NO: "",
                VOUCHER_TYPE: this.selectedSearchVoucher,
                TAKEIN_DATE: this._CurrentDate(), 
                MAT_DUEDT_EXP: "",
                DUE_DATE: this._CurrentDate(),
                INVOICE_DATE: "",
                TR_DATE: this._CurrentDate(),
                INVOICE_NO: "",
                SERIAL_NO: "",
                VAT_RATE: this.mstData.VAT_RATE,
                TCO_BUSPLACE_PK: this.mstData.TCO_BUSPLACE_PK,
            };
            this.dxg_item = [];
            // this.$refs.grdControl.loadData();
            // this.$refs.grdItem.loadData();
            setTimeout(() => {
                if (this.$refs.grdControl)
                    this.$refs.grdControl.setDataSource([]);
                if (this.$refs.grdItem)
                    this.$refs.grdItem.setDataSource([]);
                this.On_Sum(); 
            }, 1000);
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
            }

            const dso = {
                type: "control",
                selpro: "ac_sel_6050020_master",
                updpro: "ac_upd_6050020_master",
                para: [this.mstData.PK],
                elname: this.mstParas,
                data: this.mstData,
            };
            let row = await this._dsoCall(dso, "update", false);
            if (row) {
                this.mstData = {
                    ...row
                };
                if (this.mstData.PK > 0 && this.$refs.grdControl) {
                    this.$refs.grdControl.loadData();
                }
            }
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
                    updpro: "ac_pro_6050020_confirm",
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
                    updpro: "ac_pro_6050020_cancel",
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
                    updpro: "ac_sel_6050020_copy_master",
                    para: [this.mstData.PK, this.mstData.TCO_COMPANY_PK, "1"],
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
                }
            } else if (this.action == "replicate") {
                const dso = {
                    type: "process",
                    updpro: "AC_SEL_6050020_REPLICATE",
                    para: [this.mstData.PK, this.mstData.TCO_COMPANY_PK, "1"],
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
                    selpro: "ac_sel_6050020_master",
                    updpro: "ac_upd_6050020_master",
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
            //this.onCopy();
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
                this.$t("do_you_want_replicate_this_slip")
            );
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
        async onCellClickGridLeft(item) {
            this.leftclick = true;
            await this.searchMaster(item.PK);
            this.On_Sum();
        },
        cellDblClickControl(row) {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            if (row.column.dataField !== "ITEM") {
                this.selectedRow = {
                    ...row
                };
                this.dialogTitle = this.$t("control_item");
                this.codeLabel = this.$t("item_name");
                this.nameLabel = this.$t("item_name_local");
                this.dynamicHeader = this.BuildDynamicHeader("TAC_ABITEM");
                this.procedure = "ac_sel_6050040_ctl_item_popup";
                this.moreParas = null;
                this.autoSearch = true;
                this.multiSelectMode = false;
                this.$refs.refDynamicDialog.dialogIsShow = true;
            }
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
                    if (item.PL_YN == "Y") {
                        this.chkPL = "Y";
                    } else {
                        this.chkPL = "N";
                    }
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
            }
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
        onSelectItemInfo(item) {
            if (this.itemClickRow.column.dataField == "ITEM_CODE" || this.itemClickRow.column.dataField == "ITEM_NAME") {
                this.$refs.grdItem.setCellValue(
                    "ITEM_CODE",
                    item[0].ITEM_CODE,
                    this.itemClickRow.data.PK
                );
                this.$refs.grdItem.setCellValue(
                    "ITEM_NAME",
                    item[0].ITEM_NAME,
                    this.itemClickRow.data.PK
                );
                this.$refs.grdItem.setCellValue(
                    "TCO_ITEM_PK",
                    item[0].TLG_IT_ITEM_PK,
                    this.itemClickRow.data.PK
                );

                this.$refs.grdItem.setValueColumnIfNull("ITEM_CODE", item[0].ITEM_CODE);
                this.$refs.grdItem.setValueColumnIfNull("ITEM_NAME", item[0].ITEM_NAME);
                this.$refs.grdItem.setValueColumnIfNull("TCO_ITEM_PK", item[0].TLG_IT_ITEM_PK);
            }
        },
        onGetDataWH(item) {
            this.$refs.grdItem.setCellValue(
                "WAREHOUSE",
                item.WH_ID + '' + item.WH_NAME,
                this.itemClickRow.data.PK
            );
            this.$refs.grdItem.setCellValue(
                "TIN_WAREHOUSE_PK",
                item.PK,
                this.itemClickRow.data.PK
            );
            this.$refs.grdItem.setCellValue(
                "AP_COST_YN",
                'Y',
                this.itemClickRow.data.PK
            );
            this.$refs.grdItem.setValueColumnIfNull("WAREHOUSE", item.WH_ID + '' + item.WH_NAME);
            this.$refs.grdItem.setValueColumnIfNull("TIN_WAREHOUSE_PK", item.PK);

        },
        callBackDynamicDialog(item) {
            if (this.selectedTab == "tabControl") {
                if (!this.multiSelectMode) {
                    this.$refs.grdControl.setCellValue("ITEM_NM", item.CODE, this.selectedRow.data.PK);
                    this.$refs.grdControl.setCellValue("ITEM_LNM", item.NAME, this.selectedRow.data.PK);
                    this.$refs.grdControl.setCellValue("TABLE_NM", item.TABLE_NM, this.selectedRow.data.PK);
                    this.$refs.grdControl.setCellValue("ITEM_TABLE_PK", item.PK, this.selectedRow.data.PK);
                    this.$refs.grdControl.setCellValue("TAC_ABITEM_PK", item.PK, this.selectedRow.data.PK);
                } else {
                    item.forEach((e) => {
                        this.$refs.grdControl.addRowStruct({
                            ITEM: "",
                            ITEM_NM: e.CODE,
                            ITEM_LNM: e.NAME,
                            TABLE_NM: e.TABLE_NM,
                            ITEM_TABLE_PK: "",
                            TAC_ABITEM_PK: e.PK,
                            TAC_CRDA_PK: this.mstData.PK,
                        });
                    });
                    this.$refs.grdControl.getDataGridViewControl().refresh();
                }
            } else if (this.selectedTab == "tabItem") {
                if (!this.multiSelectMode) {
                    this.$refs.grdItem.setCellValue("TCO_ITEM_PK", item.PK, this.selectedRow.data.PK);
                    this.$refs.grdItem.setCellValue("ITEM_CODE", item.ITEM_CODE, this.selectedRow.data.PK);
                    this.$refs.grdItem.setCellValue("ITEM_NAME", item.ITEM_NAME, this.selectedRow.data.PK);
                    this.$refs.grdItem.setCellValue("UOM", item.UOM, this.selectedRow.data.PK);
                } else {
                    item.forEach((e) => {
                        // console.log(e);
                        var v_tr_vat_amt = null;
                        var v_bk_vat_amt = null;
                        var v_vat_amt = null;
                        var v_amt4tax = 0;

                        v_amt4tax = Number(Number(e.AP_TRFAMT) * self.mstData.TR_RATE / self.txtVatExRate); //tuyen.truong 202105 chuyen sang VAT CCY

                        if (this.mstData.VAT_RATE == "NO" || this.mstData.VAT_RATE == "NONE") {
                            v_tr_vat_amt = "";
                            v_bk_vat_amt = "";
                            v_vat_amt = "";
                        } else if (this.mstData.VAT_RATE == "0") {
                            v_tr_vat_amt = 0;
                            v_bk_vat_amt = 0;
                            v_vat_amt = 0;
                        } else {
                            const l_vat = this.vatList.find(x => x.CODE == this.mstData.VAT_RATE);
                            var l_val_3 = l_vat.VAL3;
                            v_tr_vat_amt = Math.round(
                                (parseInt(Number(l_val_3)) / 100) * v_amt4tax,
                                2
                            );
                            v_bk_vat_amt = Math.round(v_tr_vat_amt * Number((self.mstData.TR_RATE / self.mstData.BK_RATE)), self.precision);
                            v_vat_amt = Math.round(v_tr_vat_amt * Number((self.mstData.TR_RATE / self.txtVatExRate)), self.precision);
                        }
                        // console.log(e);
                        this.$refs.grdItem.addRowStruct({
                            ITEM_CODE: e.ITEM_CODE,
                            ITEM_NAME: e.ITEM_NAME,
                            TCO_ITEM_PK: e.TCO_ITEM_PK,
                            DESCRIPTION: this.mstData.DESCRIPTION, //e.REMARK,
                            DESCRIPTION_LOCAL: this.mstData.DESCRIPTION_LOCAL, //e.REMARK2,
                            AC_CD: e.AC_CD_M,
                            AC_NM: e.AC_NM_M,
                            TAC_ABACCTCODE_PK: e.TAC_ABACCTCODE_M_PK,
                            VAT_AC_CD: e.VAT_AC_CD,
                            VAT_AC_NM: e.VAT_AC_NM,
                            CALCULATE_TAX_NET_VAT: v_amt4tax,
                            TR_VAT_AMT: v_tr_vat_amt,
                            BK_VAT_AMT: v_bk_vat_amt,
                            TAX_VAT_AMT: v_vat_amt,
                            TAC_ABACCTCODE_PK_VAT: e.TAC_ABACCTCODE_PK_VAT,
                            TAC_CRDA_PK: this.mstData.PK,
                            VAT_RATE: this.mstData.VAT_RATE,
                            AP_COST_YN: "Y",
                            UOM: e.AP_UNIT,
                            UNIT_PRICE: e.AP_UPRICE,
                            ACTUAL_QTY: e.AP_QTY,
                            INVOICE_QTY: e.AP_QTY,
                            DIFF_QTY: '',
                            TR_NET_AMT: e.AP_TRFAMT, //e.TR_NET_AMT,
                            BK_NET_AMT: e.AP_TRAMT, //e.BK_NET_AMT,
                            TAC_ABPL_PK: e.TAC_ABPL_PK,
                            ORDER_NO: e.VOUCHER_NO,
                            PL_CD: e.PL_CD,
                            PL_NM: e.PL_NM,
                            TIN_WAREHOUSE_PK: e.TIN_WAREHOUSE_PK,
                            WAREHOUSE: e.WH_NAME,
                            TAC_CRDAD_OTHER_PK: e.PK,

                            //TAC_CRDA_PK:  e.AC_CD,
                            //VAT_RATE:     e.AC_CD,
                            //AP_COST_YN:   e.AC_CD,

                        });

                    });
                }
            }
        },
        async searchMaster(p_tac_bprvpv_pk) {
            const dso = {
                type: "control",
                selpro: "ac_sel_6050020_master",
                para: [p_tac_bprvpv_pk],
            };
            let row = await this._dsoCall(dso, "select", false);

            if (row) {
                this.mstData = {
                    ...row
                };
                await this.$refs.grdControl.loadData([p_tac_bprvpv_pk]);
                await this.$refs.grdItem.loadData();

            }
            this.On_Sum();
        },
        async searchMasterSeq(p_tac_hgtrh_pk) {
            const dso = {
                type: "control",
                selpro: "ac_sel_6050040_master_seq",
                para: [p_tac_hgtrh_pk],
            };
            let row = await this._dsoCall(dso, "select", false);

            if (row) {
                this.mstData = {
                    ...row
                };
                await this.$refs.grdControl.loadData();
                await this.$refs.grdItem.loadData();

            }
            this.On_Sum();
        },
        async print() {
            const lst_CIRCULARS = await this._getCommonCode("AC150001", "0");
            const CIRCULARS_info = lst_CIRCULARS[0].CODE;
            var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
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
        On_Sum() {
            this.txt_total_trans = "";
            this.txt_total_books = "";

            this.txt_total_trans_vat = "";
            this.txt_total_books_vat = "";

            this.txt_total_trans = "";
            this.txt_total_books = "";

            this.total_rows = "0 " + this.$t("row(s)");
            setTimeout(() => {
                var dxg_item = this.$refs.grdItem.getDataSource();
                var l_trans = 0;
                var l_books = 0;
                var l_trans_vat = 0;
                var l_books_vat = 0;
                this.txt_total_trans = (l_trans);
                this.txt_total_books = (l_books);
                this.txt_total_trans_vat = (l_trans_vat);
                this.txt_total_books_vat = (l_books_vat);

                dxg_item.forEach(item => {
                    l_trans = l_trans + Number(item.TR_NET_AMT);
                    l_books = l_books + Number(item.BK_NET_AMT);
                    l_trans_vat = l_trans_vat + Number(item.TR_VAT_AMT);
                    l_books_vat = l_books_vat + Number(item.BK_VAT_AMT);
                });
                this.total_rows = dxg_item.length + " " + this.$t("row(s)");
                this.txt_total_trans = (l_trans);
                this.txt_total_books = (l_books);
                this.txt_total_trans_vat = (l_trans_vat);
                this.txt_total_books_vat = (l_books_vat);

                this.txt_total_amt_trans = (l_trans) + (l_trans_vat);
                this.txt_total_amt_books = (l_books) + (l_books_vat);
            }, 500);

            // console.log(this.txt_total_amt_trans);
        },
        OnTrCcyAmount() {
            var i;
            self = this;
            var l_tr_ex_rate = 0,
                l_bk_ex_rate = 0,
                l_inv_qty = 0,
                l_diff_qty = 0,
                l_tr_diff_net_amt = 0,
                l_bk_diff_net_amt = 0,
                l_unit_price = 0,
                l_actual_qty = 0;
            var l_tr_net_amt = 0,
                l_bk_net_amt = 0,
                l_cal_tax_net_vat = 0,
                l_tr_vat_amt = 0,
                l_bk_vat_amt = 0,
                l_tax_vat_amt = 0,
                l_vat_rate = 0;

            l_tr_ex_rate = self.mstData.TR_RATE; //list tr ccy rate
            l_bk_ex_rate = self.mstData.BK_RATE; //list tr ccy rate

            for (i = 0; i < this.$refs.grdItem.getDataSource().length; i++) {
                var item = this.$refs.grdItem.getDataSource()[i];

                l_inv_qty = Number(item.INVOICE_QTY);
                l_diff_qty = Number(item.DIFF_QTY);
                l_actual_qty = Number(item.ACTUAL_QTY);
                l_unit_price = Number(item.UNIT_PRICE);
                l_tr_diff_net_amt = Number(item.TR_DIFF_NET_AMT);
                l_tr_net_amt = Number(item.TR_NET_AMT);
                l_tr_vat_amt = Number(item.TR_VAT_AMT);
                l_vat_rate = Number(item.VAT_RATE);

                const l_vat = self.vatList.find(x => x.CODE == l_vat_rate);
                var l_val_3 = l_vat.VAL3;

                // amount diff_qty
                l_diff_qty = l_actual_qty - l_inv_qty;

                // amount tr_diff_net_amt / bk_diff_net_amt
                l_tr_diff_net_amt = Number(l_diff_qty * l_unit_price);
                l_bk_diff_net_amt = l_tr_diff_net_amt * Number(l_tr_ex_rate / l_bk_ex_rate);

                // amount tr/bk_net_amt
                l_tr_net_amt = l_inv_qty * l_unit_price;
                l_bk_net_amt = l_tr_net_amt * Number(l_tr_ex_rate / l_bk_ex_rate);

                // amount calculate_tax_net_vat
                l_cal_tax_net_vat = l_tr_net_amt * Number(l_tr_ex_rate / self.txtVatExRate);

                //l_tr_vat_amt = Math.round(l_vat_rate / 100) * l_tr_net_amt;
                l_tr_vat_amt = Math.round(l_val_3 / 100) * l_tr_net_amt;
                l_tr_vat_amt = this._formatNumber(l_tr_vat_amt, 2);

                l_bk_vat_amt = l_tr_vat_amt * Number(l_tr_ex_rate / l_bk_ex_rate);
                l_bk_vat_amt = this._formatNumber(l_bk_vat_amt, 0);
                l_tax_vat_amt = Math.round(l_tr_vat_amt * (l_tr_ex_rate / self.txtVatExRate));
                l_tax_vat_amt = this._formatNumber(l_tax_vat_amt, 0);

                this.$refs.grdItem.setCellValue("DIFF_QTY", l_diff_qty, item.PK);
                this.$refs.grdItem.setCellValue("TR_DIFF_NET_AMT", l_tr_diff_net_amt, item.PK);
                this.$refs.grdItem.setCellValue("BK_DIFF_NET_AMT", l_bk_diff_net_amt, item.PK);
                this.$refs.grdItem.setCellValue("TR_NET_AMT", l_tr_net_amt, item.PK);
                this.$refs.grdItem.setCellValue("BK_NET_AMT", l_bk_net_amt, item.PK);
                this.$refs.grdItem.setCellValue("CALCULATE_TAX_NET_VAT", l_cal_tax_net_vat, item.PK);
                this.$refs.grdItem.setCellValue("TR_VAT_AMT", l_tr_vat_amt, item.PK);
                this.$refs.grdItem.setCellValue("BK_VAT_AMT", l_bk_vat_amt, item.PK);
                this.$refs.grdItem.setCellValue("TAX_VAT_AMT", l_tax_vat_amt, item.PK);
            }
        },
        onCellPreparedItem(e) {
            if (e.rowType == "data") {
                if (e.column.dataField == "UNIT_PRICE") {
                    e.cellElement.style.backgroundColor = this.accColor;
                    //e.cellElement.style.fontWeight = 'bold';
                }
                if (e.column.dataField == "INVOICE_QTY") {
                    e.cellElement.style.backgroundColor = this.accColor;
                }
                if (e.column.dataField == "TR_NET_AMT") {
                    e.cellElement.style.backgroundColor = this.accColor;
                }
                if (e.column.dataField == "BK_NET_AMT") {
                    e.cellElement.style.backgroundColor = this.accColor;
                }
            }
        },
        //display tab
        onDisplayTab() {
            this.showContract = this.showContract ? false : true;
            this.myIcon = !this.showContract ? "up" : "down";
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

        async onChangeCompany1() {
            this.bizPlaceListS = [];
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_v2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceListS = await this._dsoCall(dso_bizplace_list, 'select', false, 'acntStyle')
            if (this.bizPlaceListS.length > 0) {
                this.selectbizPlace = this.bizPlaceListS[0].PK;
            }
            // console.log('vng-154-dvg^_^: > file: 6030014.vue > line 2528 > onChangeCompany1 > this.mstData.TCO_COMPANY_PK', this.mstData.TCO_COMPANY_PK);

            // voucher type
            this.searchVoucherList = await this._callProcedure("ac_sel_voucher_type", [
                this.selectedCompany,
                "ACBG0130",
                "AP",
            ]);

        },
        onChangGrid(row, colName) {
            //  if (row.length > 0) {
            // for (var i = 0; i < e.length; i++) {
            //     if (e[i].CONFIRM_YN == 'Y') {
            //        this.txt_str = this.txt_str + e[i].TAC_CARECV_PK + ",";
            //        this.txt_index = this.txt_index + 1;
            //   }
            // }
            var l_net_tramt = 0;
            var l_net_bkamt = 0;

            var l_tax_trans = 0;
            var l_tax_books = 0;
            var l_tax_vnd = 0;
            const l_vat = self.vatList.find(x => x.CODE == row.data.VAT_RATE);
            var l_val_3 = l_vat.VAL3;
            if (colName === "VAT_RATE") {

                if (row.data.VAT_RATE == "NO" || row.data.VAT_RATE == "NONE") {
                    row.data.TR_VAT_AMT = "";
                    row.data.BK_VAT_AMT = "";
                    row.data.TAX_VAT_AMT = "";
                } else if (row.data.VAT_RATE == "0") {
                    row.data.TR_VAT_AMT = 0;
                    row.data.BK_VAT_AMT = 0;
                    row.data.TAX_VAT_AMT = 0;
                } else {
                    row.data.TR_VAT_AMT = Math.round(
                        (parseInt(Number(l_val_3)) / 100) * Number(row.data.CALCULATE_TAX_NET_VAT),
                        2
                    );
                    // row.data.TR_VAT_AMT = Math.round(
                    //     (parseInt(Number(row.data.VAT_RATE)) / 100) * Number(row.data.CALCULATE_TAX_NET_VAT),
                    //     2
                    // );
                    row.data.BK_VAT_AMT = Math.round(
                        Number(row.data.TR_VAT_AMT) *
                        Number((self.mstData.TR_RATE / self.mstData.BK_RATE)),
                        self.precision
                    );
                    row.data.TAX_VAT_AMT = Math.round(
                        Number(row.data.TR_VAT_AMT) * Number((self.mstData.TR_RATE / self.txtVatExRate)),
                        self.precision
                    );

                }
            } else if (colName === "UNIT_PRICE" || colName === "INVOICE_QTY") {
                l_net_tramt = Math.round(Number(row.data.UNIT_PRICE) * Number(row.data.INVOICE_QTY),
                    self.precision
                ); // trans amt
                l_net_bkamt = Number(l_net_tramt * (self.mstData.TR_RATE / self.mstData.BK_RATE));

                row.data.TR_NET_AMT = l_net_tramt;
                row.data.BK_NET_AMT = l_net_bkamt;

                // VAT                 
                row.data.CALCULATE_TAX_NET_VAT = Number(l_net_tramt * self.mstData.TR_RATE / self.txtVatExRate); //tuyen.truong 202105 chuyen sang VAT CCY
                // row.data.TR_VAT_AMT = Math.round(
                //     (parseInt(Number(row.data.VAT_RATE)) / 100) * Number(row.data.CALCULATE_TAX_NET_VAT),
                //     2
                // );
                row.data.TR_VAT_AMT = Math.round(
                    (parseInt(Number(l_val_3)) / 100) * Number(row.data.CALCULATE_TAX_NET_VAT),
                    2
                );
                row.data.BK_VAT_AMT = Math.round(
                    row.data.TR_VAT_AMT *
                    (self.mstData.TR_RATE / self.mstData.BK_RATE),
                    self.precision
                );
                row.data.TAX_VAT_AMT = Math.round(
                    row.data.TR_VAT_AMT * (self.mstData.TR_RATE / self.txtVatExRate),
                    self.precision
                );
                // VAT       

                /*
                  var l_uprice = grdDtl.GetGridData(event.row, g_Dtl_UPrice);
                  var l_qty = grdDtl.GetGridData(event.row, g_Dtl_Inv_Qty);
                  var l_net_tramt = Number(l_uprice) * Number(l_qty); // trans amt
                  var l_bk_rate = Number(txtBookRate.text);
                  var l_tr_rate = Number(txtTransCcyAP.text);
                  var l_net_bkamt = Number( l_net_tramt * l_tr_rate / l_bk_rate) ;		                  grdDtl.SetGridText(event.row, g_Dtl_Inv_Net_Tr_Amt, FormatCalculate(lstTransCcy.value, l_net_tramt));
                  grdDtl.SetGridText(event.row, g_Dtl_Inv_Net_Bk_Amt, FormatCalculate(lstBook_Ccy.value, l_net_bkamt));		                  var l_tr_rate_tax = Number(txtTransCcy4TAX.text);
                  var l_vat_ex_rate = Number(txtVATCurrRate.text);
                  var l_tax_net_value = Number(l_net_tramt * l_tr_rate_tax/l_vat_ex_rate); //tuyen.truong 202105 chuyen sang VAT CCY
                  grdDtl.SetGridText(event.row, g_Tax_Net_Value, FormatCalculate(lstTransCcy.value, l_tax_net_value));

                  var l_sum_Inv_Net_Tr_Amt = 0, l_sum_Inv_Net_Bk_Amt = 0;
                  var i;
                  for(i = 1; i < grdDtl.rows; i++)
                  {
                    l_sum_Inv_Net_Tr_Amt += Number(grdDtl.GetGridData(i, g_Dtl_Inv_Net_Tr_Amt));
                    l_sum_Inv_Net_Bk_Amt += Number(grdDtl.GetGridData(i, g_Dtl_Inv_Net_Bk_Amt));
                  }
                  lblTotal_FAMT.text = l_sum_Inv_Net_Tr_Amt.toFixed(3);
                  lblTotal_AMT.text = l_sum_Inv_Net_Bk_Amt.toFixed(3);
                */

            }

        },
    },
};
</script>
