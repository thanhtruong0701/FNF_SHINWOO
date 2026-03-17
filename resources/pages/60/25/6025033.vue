<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row>
        <!--left panel-->
        <v-col class="px-0" v-show="showLeft" :cols="leftCols">
            <v-card>
                <v-container fluid class="pb-0">
                    <v-row dense>
                        <v-col cols="6" class="py-1">
                            <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="selectedCompany"></v-select>
                        </v-col>
                        <v-col cols="6">
                            <v-select dense hide-details :rules="validationRule.require" item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceListS" v-model="lstBizPlace"></v-select>
                        </v-col>
                    </v-row>
                    <v-row dense>
                        <v-col cols="4" class="py-1">
                            <datePicker :label="$t('from')" :defaultType="'startOfMonth'" @returnValue="from_date = $event">
                            </datePicker>
                        </v-col>
                        <v-col cols="4">
                            <datePicker :label="$t('to')" @returnValue="to_date = $event">
                            </datePicker>
                        </v-col>
                        <v-col cols="4" class="py-1">
                            <v-text-field clearable dense hide-details :label="$t('seq')" v-model="txtSearchSeq" @keypress.enter="leftSearch"></v-text-field>
                        </v-col>
                    </v-row>
                    <v-row dense>
                        <v-col cols="4" class="py-1">
                            <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('voucher_type')" :items="searchVoucherList" v-model="selectedSearchVoucher"></v-select>
                        </v-col>
                        <v-col cols="4" class="py-1">
                            <v-text-field clearable dense hide-details :label="$t('crt_by')" v-model="txtSearchCreateBy"></v-text-field>
                        </v-col>
                        <v-col cols="4" class="py-1">
                            <v-text-field clearable dense hide-details :label="$t('voucher_no')" v-model="txtSearchVoucherNo" @keypress.enter="leftSearch"></v-text-field>
                        </v-col>
                    </v-row>
                    <v-row dense>
                        <v-col cols="6" class="py-1">
                            <v-select clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('status')" :items="statusList" v-model="selectedStatus"></v-select>
                        </v-col>
                        <v-col cols="5" class="py-1">
                            <v-text-field clearable dense hide-details :label="$t('description')" v-model="txtSearchDescription"></v-text-field>
                        </v-col>
                        <v-col cols="1" class="py-1">
                            <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="leftSearch">
                                <v-icon v-if="showLeft">mdi-magnify</v-icon>
                            </v-btn>
                        </v-col>
                    </v-row>
                    <!--left table-->
                    <v-row align="center" justify="center">
                        <v-col cols="12">
                            <v-card tile>
                                <DxDataGrid ref="leftDataGrid" column-resizing-mode="widget" key-expr="PK" :allow-column-resizing="true" :column-auto-width="true" :data-source="leftDataList" :height="limitHeightLeft" :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onRowClick="onRowClickLeft" :columns="leftHeader">
                                    <DxPaging v-if="leftDataList.length < 500" :page-size="leftDataList.length" />
                                    <DxScrolling v-else mode="infinite" />
                                    <DxSelection mode="single" />
                                </DxDataGrid>
                            </v-card>
                        </v-col>
                    </v-row>
                </v-container>
            </v-card>
        </v-col>
        <!--right panel-->
        <v-col class="px-0" :cols="rightCols">
            <v-card class="pa-0">
                <v-form lazy-validation ref="entryForm" v-model="formIsValid">
                    <v-container fluid>
                        <v-row dense>
                            <v-col cols="3">
                                <div class="d-flex">
                                    <v-btn icon tile color="success" :disabled="isProcessing" @click="toggleLeft">
                                        <v-icon v-if="showLeft">mdi-skip-previous</v-icon>
                                        <v-icon v-if="!showLeft">mdi-skip-next</v-icon>
                                    </v-btn>
                                    <v-select class="pr-4" dense hide-details background-color="yellow lighten-4" validate-on-blur :rules="validationRule.require" item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="mstData.TCO_COMPANY_PK" @change="onChangeCompany"></v-select>
                                </div>
                            </v-col>
                            <v-col cols="2">
                                <v-select dense hide-details background-color="yellow lighten-4" validate-on-blur :rules="validationRule.require" item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="mstData.TCO_BUSPLACE_PK" @change="onChangeBizPlace"></v-select>
                            </v-col>
                            <v-col cols="1">
                                <v-checkbox hide-details dense class="mt-0" true-value="Y" false-value="N" v-model="mstData.AUTO_YN" :label="$t('auto')"></v-checkbox>
                            </v-col>
                            <v-col cols="1">
                                <v-select dense hide-details validate-on-blur :rules="validationRule.require" item-value="CODE" item-text="NAME" :label="$t('voucher_type')" :items="voucherList" v-model="mstData.VOUCHER_TYPE"></v-select>
                            </v-col>
                            <v-col cols="2">
                                <v-text-field clearable dense hide-details :readonly="mstData.AUTO_YN == 'Y'" :label="$t('voucher_no')" v-model="mstData.VOUCHER_NO"></v-text-field>
                            </v-col>
                            <v-col cols="1">
                                <v-text-field clearable dense hide-details :label="$t('seq')" @keypress.enter="searchMasterSeq(mstData.TAC_HGTRH_PK)" v-model="mstData.TAC_HGTRH_PK"></v-text-field>
                            </v-col>
                            <v-col cols="2" class="py-0 text-right">
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onAddNew" v-on="on">
                                            <v-icon>mdi-plus-box</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>{{ $t("new") }}</span>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-btn icon tile :color="currentTheme" :disabled="btnStatus || isProcessing" @click="onSave" v-on="on">
                                            <v-icon>mdi-content-save</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>{{ $t("save") }}</span>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-btn icon tile color="error" :disabled="
                          (mstData.TR_STATUS != '2' &&
                            mstData.TR_STATUS != '1') ||
                            isProcessing
                        " @click="onDelete" v-on="on">
                                            <v-icon>mdi-delete</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>{{ $t("delete") }}</span>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onCopy" v-on="on">
                                            <v-icon>mdi-content-copy</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>{{ $t("copy") }}</span>
                                </v-tooltip>
                            </v-col>
                        </v-row>
                        <v-row dense>
                            <v-col cols="2">
                                <datePicker :label="$t('transaction_date')" :rules="validationRule.require" :inputValue="mstData.TR_DATE" @returnValue="mstData.TR_DATE = $event">
                                </datePicker>
                            </v-col>
                            <v-col cols="2">
                                <v-select dense hide-details validate-on-blur :rules="validationRule.require" item-value="PK" item-text="TEXT" background-color="yellow lighten-4" :label="$t('organization')" :items="orgList" v-model="mstData.TCO_ORG_PK"></v-select>
                            </v-col>
                            <v-col cols="1">
                                <v-text-field ref="status" readonly dense hide-details :label="$t('status')" :value="_formatSlipStatus(mstData.TR_STATUS)"></v-text-field>
                            </v-col>
                            <v-col cols="2">
                                <v-text-field clearable dense hide-details :label="$t('emp_name')" @dblclick="openEmployeeDialog" v-model="mstData.TR_PERSON"></v-text-field>
                            </v-col>
                            <v-col cols="2">
                                <v-text-field clearable dense hide-details :label="$t('enclose')" v-model="mstData.TR_ENCLOSE"></v-text-field>
                            </v-col>

                            <v-col cols="1">
                                <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('report_type')" :items="reportTypeList" v-model="selectedReportType"></v-select>
                            </v-col>
                            <v-col cols="2" class="py-0 text-right">
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-btn icon tile color="success" :disabled="mstData.TR_STATUS != '1' || isProcessing" @click="onConfirm" v-on="on">
                                            <v-icon>mdi-check-circle</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>{{ $t("confirm") }}</span>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-btn icon tile color="error" :disabled="mstData.TR_STATUS != '2' || isProcessing" @click="onCancel" v-on="on">
                                            <v-icon>mdi-cancel</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>{{ $t("cancel") }}</span>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onReplicate" v-on="on">
                                            <v-icon>mdi-content-duplicate</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>{{ $t("replicate") }}</span>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-btn icon tile color="success" :disabled="isProcessing" @click="print" v-on="on">
                                            <v-icon>mdi-file-excel</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>{{ $t("export_excel") }}</span>
                                </v-tooltip>
                            </v-col>
                        </v-row>
                        <v-row dense>
                            <v-col cols="3">
                                <v-text-field readonly dense hide-details validate-on-blur :rules="validationRule.require" background-color="yellow lighten-4" :label="$t('trans_type')" v-model="mstData.TRANS_NAME"></v-text-field>
                            </v-col>
                            <v-col cols="3">
                                <v-text-field clearable dense hide-details :label="$t('partner_name')" @dblclick="openPartnerDialog('master')" v-model="mstData.PARTNER_NAME"></v-text-field>
                            </v-col>
                            <v-col cols="3">
                                <v-text-field clearable dense hide-details :label="$t('description')" v-model="mstData.DESCRIPTION"></v-text-field>
                            </v-col>
                            <v-col cols="3">
                                <v-text-field clearable dense hide-details :label="$t('description_local')" v-model="mstData.DESCRIPTION_LOCAL"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row class='my-0 py-0' :class="!showPersonal ? 'pb-2' : ''">
                            <v-col cols='12' class='my-0 pb-0'>
                                <v-card-title class="subtitle-1 primary-gradient white--text py-1 mouse-hover" @click="onDisplayTab('PERSONAL')" style="cursor: pointer;">
                                    <span>{{ $t('other_infor') }}</span>
                                </v-card-title>
                            </v-col>
                        </v-row>
                        <span v-show="showPersonal">
                            <v-row dense>
                                <v-col cols="3" class="py-2">
                                    <v-text-field clearable dense hide-details :label="$t('description_foreign')" v-model="mstData.DESCRIPTION_FOREIGN"></v-text-field>
                                </v-col>
                                <v-col cols="2" class="py-2">
                                    <v-text-field readonly dense hide-details :label="$t('crt_by')" v-model="mstData.CRT_BY"></v-text-field>
                                </v-col>
                                <v-col cols="2" class="py-2">
                                    <v-text-field readonly dense hide-details :label="$t('crt_dt')" v-model="mstData.CRT_DT"></v-text-field>
                                </v-col>
                                <v-col cols="2" class="py-2">
                                    <v-text-field readonly dense hide-details :label="$t('mod_by')" v-model="mstData.MOD_BY"></v-text-field>
                                </v-col>
                                <v-col cols="1" class="py-2">
                                    <v-text-field readonly dense hide-details :label="$t('mod_dt')" v-model="mstData.MOD_DT"></v-text-field>
                                </v-col>
                                <v-col cols="1" class="py-2">
                                    <v-text-field dense hide-details readonly :label="$t('book_ccy')" v-model="txtBookCCY"></v-text-field>
                                </v-col>
                                <v-col cols="1" class="py-2">
                                    <v-text-field dense hide-details readonly :label="$t('book_ex_rate')" v-model="txtBookExRate"></v-text-field>
                                </v-col>
                            </v-row>
                        </span>
                        <!-- Table -->
                        <v-row align="center" justify="center" dense>
                            <v-col :cols="dtlGridCols">
                                <div class="d-flex">
                                    <v-card tile>
                                        <v-row dense>
                                            <v-col cols="2" class="pt-3">
                                                <v-text-field dense hide-details readonly :label="$t('transaction_debit')" v-model="txtSumTransDebit"></v-text-field>
                                            </v-col>
                                            <v-col cols="2" class="pt-3">
                                                <v-text-field dense hide-details readonly :label="$t('book_debit')" v-model="txtSumBookDebit"></v-text-field>
                                            </v-col>
                                            <v-col cols="2" class="pt-3">
                                                <v-text-field dense hide-details readonly :label="$t('total_transaction_debit')" v-model="txtTotalTransDebit"></v-text-field>
                                            </v-col>
                                            <v-col cols="2" class="pt-3">
                                                <v-text-field dense hide-details readonly :label="$t('total_book_debit')" v-model="txtTotalBookDebit"></v-text-field>
                                            </v-col>
                                            <v-col cols="4" class="text-right">
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-btn icon tile :color="currentTheme" :disabled="btnStatus || isProcessing" @click="onAddNewDebit" v-on="on">
                                                            <v-icon>mdi-plus-box</v-icon>
                                                        </v-btn>
                                                    </template>
                                                    <span>{{ $t("new") }}</span>
                                                </v-tooltip>
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-btn icon tile :color="currentTheme" :disabled="btnStatus || isProcessing" @click="onSaveDebit(mstData.PK)" v-on="on">
                                                            <v-icon>mdi-content-save</v-icon>
                                                        </v-btn>
                                                    </template>
                                                    <span>{{ $t("save") }}</span>
                                                </v-tooltip>
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-btn icon tile color="error" :disabled="btnStatus || isProcessing" @click="onDeleteDebit" v-on="on">
                                                            <v-icon>mdi-delete</v-icon>
                                                        </v-btn>
                                                    </template>
                                                    <span>{{ $t("delete") }}</span>
                                                </v-tooltip>
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-btn icon tile :color="currentTheme" :disabled="btnStatus || isProcessing" @click="onCopyDebit" v-on="on">
                                                            <v-icon>mdi-content-copy</v-icon>
                                                        </v-btn>
                                                    </template>
                                                    <span>{{ $t("copy") }}</span>
                                                </v-tooltip>
                                                <v-tooltip bottom v-show=false>
                                                    <template v-slot:activator="{ on }">
                                                        <v-btn icon v-show=false tile :color="currentTheme" :disabled="btnStatus || isProcessing" @click="onUpDebit" v-on="on">
                                                            <v-icon>mdi-arrow-up-bold-circle</v-icon>
                                                        </v-btn>
                                                    </template>
                                                    <span>{{ $t("up") }}</span>
                                                </v-tooltip>
                                                <v-tooltip bottom v-show=false>
                                                    <template v-slot:activator="{ on }">
                                                        <v-btn v-show=false icon tile :color="currentTheme" :disabled="btnStatus || isProcessing" @click="onDownDebit" v-on="on">
                                                            <v-icon>mdi-arrow-down-bold-circle</v-icon>
                                                        </v-btn>
                                                    </template>
                                                    <span>{{ $t("down") }}</span>
                                                </v-tooltip>
                                            </v-col>
                                        </v-row>
                                        <DxDataGrid ref="grdDebit" column-resizing-mode="widget" key-expr="PK" :allow-column-resizing="true" :column-auto-width="true" :data-source="debitList" :height="limitHeightRight / 2" :show-borders="true" :show-column-lines="true" :show-row-lines="true" @selection-changed="onSelectionDebitChanged" @row-updated="updateRowStatusDebit" :onRowPrepared="onRowPrepared" :columns="rightHeader" :onRowClick="onRowClickDebit" @cellDblClick="cellDebitDblClick">
                                            <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" />
                                            <DxPaging :page-size="debitList.length" />
                                            <DxKeyboardNavigation :edit-on-key-press="true" />
                                            <DxSelection mode="multiple" v-if="true" />
                                        </DxDataGrid>
                                        <v-row dense>
                                            <v-col cols="2" class="pt-3">
                                                <v-text-field dense hide-details readonly :label="$t('transaction_credit')" v-model="txtSumTransCredit"></v-text-field>
                                            </v-col>
                                            <v-col cols="2" class="pt-3">
                                                <v-text-field dense hide-details readonly :label="$t('book_credit')" v-model="txtSumBookCredit"></v-text-field>
                                            </v-col>
                                            <v-col cols="2" class="pt-3">
                                                <v-text-field dense hide-details readonly :label="$t('total_transaction_credit')" v-model="txtTotalTransCredit"></v-text-field>
                                            </v-col>
                                            <v-col cols="2" class="pt-3">
                                                <v-text-field dense hide-details readonly :label="$t('total_book_credit')" v-model="txtTotalBookCredit"></v-text-field>
                                            </v-col>
                                            <v-col cols="4" class="text-right">
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-btn icon tile :color="currentTheme" :disabled="btnStatus || isProcessing" @click="onAddNewCredit" v-on="on">
                                                            <v-icon>mdi-plus-box</v-icon>
                                                        </v-btn>
                                                    </template>
                                                    <span>{{ $t("new") }}</span>
                                                </v-tooltip>
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-btn icon tile :color="currentTheme" :disabled="btnStatus || isProcessing" @click="onSaveCredit(mstData.PK)" v-on="on">
                                                            <v-icon>mdi-content-save</v-icon>
                                                        </v-btn>
                                                    </template>
                                                    <span>{{ $t("save") }}</span>
                                                </v-tooltip>
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-btn icon tile color="error" :disabled="btnStatus || isProcessing" @click="onDeleteCredit" v-on="on">
                                                            <v-icon>mdi-delete</v-icon>
                                                        </v-btn>
                                                    </template>
                                                    <span>{{ $t("delete") }}</span>
                                                </v-tooltip>
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-btn icon tile :color="currentTheme" :disabled="btnStatus || isProcessing" @click="onCopyCredit" v-on="on">
                                                            <v-icon>mdi-content-copy</v-icon>
                                                        </v-btn>
                                                    </template>
                                                    <span>{{ $t("copy") }}</span>
                                                </v-tooltip>
                                                <v-tooltip bottom v-show=false>
                                                    <template v-slot:activator="{ on }">
                                                        <v-btn icon v-show=false tile :color="currentTheme" :disabled="btnStatus || isProcessing" @click="onUpCredit" v-on="on">
                                                            <v-icon>mdi-arrow-up-bold-circle</v-icon>
                                                        </v-btn>
                                                    </template>
                                                    <span>{{ $t("up") }}</span>
                                                </v-tooltip>
                                                <v-tooltip bottom v-show=false>
                                                    <template v-slot:activator="{ on }">
                                                        <v-btn icon v-show=false tile :color="currentTheme" :disabled="btnStatus || isProcessing" @click="onDownCredit" v-on="on">
                                                            <v-icon>mdi-arrow-down-bold-circle</v-icon>
                                                        </v-btn>
                                                    </template>
                                                    <span>{{ $t("down") }}</span>
                                                </v-tooltip>
                                            </v-col>
                                        </v-row>
                                        <DxDataGrid ref="grdCredit" column-resizing-mode="widget" key-expr="PK" :allow-column-resizing="true" :column-auto-width="true" :data-source="creditList" :height="limitHeightRight / 2" :show-borders="true" :show-column-lines="true" :show-row-lines="true" @selection-changed="onSelectionCreditChanged" :onRowPrepared="onRowPrepared" :columns="rightHeader" @row-updated="updateRowStatusCredit" :onRowClick="onRowClickCredit" @cellDblClick="cellCreditDblClick">
                                            <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" />
                                            <DxPaging :page-size="creditList.length" />
                                            <DxKeyboardNavigation :edit-on-key-press="true" />
                                            <DxSelection mode="multiple" v-if="true" />
                                        </DxDataGrid>
                                    </v-card>
                                    <v-btn icon tile color="success" :disabled="isProcessing" @click="toggleCtl">
                                        <v-icon v-if="showCtl">mdi-skip-previous</v-icon>
                                        <v-icon v-if="!showCtl">mdi-skip-next</v-icon>
                                    </v-btn>
                                </div>
                            </v-col>
                            <v-col v-show="showCtl" :cols="ctlCols" align-self="start">
                                <v-row dense>
                                    <v-col cols="12" align="right">
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSaveCtl" v-on="on">
                                                    <v-icon>mdi-content-save</v-icon>
                                                </v-btn>
                                            </template>
                                            <span>{{ $t("save") }}</span>
                                        </v-tooltip>
                                    </v-col>
                                </v-row>
                                <DxDataGrid ref="grdControl" column-resizing-mode="widget" key-expr="PK" :allow-column-resizing="true" :column-auto-width="true" :data-source="ctlList" :height="limitHeightRight + 50" :show-borders="true" :show-column-lines="true" :show-row-lines="true" @row-updated="updateRowStatusControl" :onRowPrepared="onRowPreparedCtl" :columns="ctlHeader" @cellDblClick="cellControlDblClick">
                                    <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" />
                                    <DxPaging :page-size="ctlList.length" />
                                    <DxKeyboardNavigation :edit-on-key-press="true" />
                                    <DxSelection mode="single" v-if="true" />
                                </DxDataGrid>
                            </v-col>
                        </v-row>
                    </v-container>
                </v-form>
            </v-card>
        </v-col>
    </v-row>

    <!-- <account-dialog
      ref="accountDialog"
      :multiSelectMode="multiSelectMode"
      @returnAccountInfo="mappingAccount"
    ></account-dialog> -->
    <account-local-dialog ref="accountDialog" :multiSelectMode="multiSelectMode" :accountCodePK="txtAccountCodePK" @returnAccountInfo="mappingAccount"></account-local-dialog>

    <partner-dialog ref="partnerDialog" :companyPK="mstData.TCO_COMPANY_PK" @callBackData="mappingPartner"></partner-dialog>
    <transaction-type-dialog ref="transTypeDialog" @returnTransactionTypeInfo="mappingTransType"></transaction-type-dialog>
    <cost-center-n-dialog ref="refPLCenter" :companyPK="mstData.TCO_COMPANY_PK" :bizPlace="mstData.TCO_BUSPLACE_PK" @returnData="callBackPLCenter"></cost-center-n-dialog>
    <dynamic-dialog ref="refDynamicDialog" :companyPK="mstData.TCO_COMPANY_PK" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :from_date="dynamicFromDate" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="callBackDynamicDialog"></dynamic-dialog>
    <dynamic-dialog ref="refEmployeeAdvDialog" :companyPK="mstData.TCO_COMPANY_PK" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="callBackEmployeeAdvDialog"></dynamic-dialog>
    <confirm-dialog ref="refConfirmDialog" @onConfirm="confirmMaster"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <ctrl-apply-invoice-dialog ref="ctrlapplyinvoice" @returnApplyInvoiceInfo="returnApplyInvoiceInfo" :company="mstData.TCO_COMPANY_PK" :accountItem="accountItem" :partnerItem="PartnerItem" :date="mstData.TR_DATE" :ccy="getCcy"></ctrl-apply-invoice-dialog>
</v-container>
</template>

<script>
export default {
    layout: "default",
    middleware: "user",

    components: {
        ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
        DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
        CostCenterNDialog: () => import("@/components/dialog/CostCenterNDialog"),
        //accountDialog: () => import("@/components/dialog/AccountDialog"),
        AccountLocalDialog: () => import("@/components/dialog/AccountLocalDialog"),
        partnerDialog: () => import("@/components/dialog/PartnerDialog"),
        transactionTypeDialog: () =>
            import("@/components/dialog/TransactionTypeDialog"),
        datePicker: () => import("@/components/control/DatePicker"),
        AlertDialog: () => import("@/components/dialog/AlertDialog"),
        CtrlApplyInvoiceDialog: () => import("@/components/dialog/CtrlApplyInvoiceDialog")
    },
    data: () => ({
        dynamicFromDate: "",
        transTypeList: [],
        selectedDebitDatas: [],
        selectedCreditDatas: [],
        txtSumTransDebit: 0,
        txtSumTransCredit: 0,
        txtSumBookDebit: 0,
        txtSumBookCredit: 0,
        precision: 2,
        formIsValid: undefined,
        statusList: [],
        btnStatus: false,
        selectedRowDetail: {},
        moreParas: null,
        autoSearch: false,
        dynamicHeader: [],
        codeLabel: "",
        nameLabel: "",
        dialogTitle: "",
        procedure: "",
        multiSelectMode: false,
        txtTotalTransDebit: "0",
        txtTotalTransCredit: "0",
        txtTotalBookDebit: "0",
        txtTotalBookCredit: "0",
        txt_total_debit_tr: 0,
        txt_total_debit_bk: 0,
        debitList: [],
        creditList: [],
        ctlList: [],
        mstData: null,
        searchVoucherList: [],
        selectedSearchVoucher: "PS",
        txtSearchDescription: "",
        txtSearchCreateBy: "",
        txtSearchVoucherNo: "",
        txtSearchSeq: "",
        selectedStatus: "1",
        leftCols: 0,
        ctlCols: 0,
        showLeft: false,
        showCtl: false,
        companyList: [],
        voucherList: [],
        orgList: [],
        languageList: [],
        dataList: [],
        leftDataList: [],
        txtBookExRate: "",
        selectedReportType: "",
        txtBookCCY: "",
        reportTypeList: [],
        from_date: "",
        to_date: "",
        ccyList: [],
        exchangeRateList: [],
        mstPara: [],
        selectedGrid: "",
        selectedRow: null,
        partnerDialogType: "",
        vatList: [],
        selectedRowsData: {},
        accountItem: {},
        PartnerItem: {},
        getCcy: "",
        bizPlaceList: [],
        bizPlaceListS: [],
        lstBizPlace: "",
        showPersonal: false,
        txtAccountCodePK: '',
        _getAutoYn:"N"
    }),

    watch: {
        async "mstData.TR_DATE"(val) {
            if (val) {
                this.exchangeRateList = await this._getExChangRateList(
                    this.mstData.TCO_COMPANY_PK,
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
        async "mstData.TCO_COMPANY_PK"(val) {
            if (!val) {
                this.orgList = await this._getOrg(val);
            }
        },
        "mstData.PARTNER_NAME"(val) {
            if (!val) {
                this.mstData.TCO_BUSPARTNER_PK = "";
            }
        },
        "mstData.TR_PERSON"(val) {
            if (!val) {
                this.mstData.TAC_EMPLOYEE_ADV_PK = "";
            }
        },
        "mstData.TR_STATUS"(val) {
            if (val == "0" || val == "2" || val == "3") {
                this.btnStatus = true;
            } else {
                this.btnStatus = false;
            }
        }
    },
    async created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.initMasterData();
        const seft = this;
        this.getCompanyList();
        this.searchVoucherList = await this._callProcedure("ac_sel_voucher_type", [
            this.selectedCompany,
            "ACBG0130",
            "PV"
        ]);
        this.transTypeList = await this._callProcedure(
            "ac_sel_6025030_trans_type",
            [this.selectedCompany, "EACAB011", "6025030"]
        );
        if (this.transTypeList.length > 0) {
            this.mstData.TRANS_NAME = this.transTypeList[0].TR_TYPE + " - " + this.transTypeList[0].TR_TPNM;
            this.mstData.TAC_ABTRTYPE_PK = this.transTypeList[0].PK;
            this.mstData.DESCRIPTION = this.transTypeList[0].DESCRIPT;
            this.mstData.DESCRIPTION_LOCAL = this.transTypeList[0].DESCRIPTLOCAL;
            this.mstData.DESCRIPTION_FOREIGN = this.transTypeList[0].DESCRIPTKOR;
        }
        this.selectedSearchVoucher = this.searchVoucherList[0].CODE;
        this.mstData.VOUCHER_TYPE = this.selectedSearchVoucher;
        this.voucherList = [...this.searchVoucherList];

        this.orgList = await this._getOrg(this.selectedCompany);
        const commoncode = await this._getCommonCode2(
            ["ACAB0110", "COAB0070", "GFQC0016", "ACBG0010", "APVATRATE", "ACBG0040", "EACAB004"],
            this.selectedCompany
        );
        this.ccyList = commoncode[0];
        this.languageList = commoncode[1];
        var copy_report = [...commoncode[2]];
        copy_report = copy_report.filter(x => x.DESCRIPTION == "P" || x.DESCRIPTION == "ALL")
        this.reportTypeList = copy_report.sort(function (a, b) {
            return a.ORD - b.ORD;
        });
        if (this.reportTypeList.length > 0) {
            this.selectedReportType = this.reportTypeList[0].CODE;
        }
        this.statusList = commoncode[3];
        this.vatList = commoncode[4];
        const result = commoncode[5];
        result.forEach(e => {
            if (e.DEF_YN == "Y") {
                seft.txtBookCCY = e.CODE;
                seft.precision = e.VAL3;
            }
        });
        this.txtBookExRate = await this._getExchangeRate(
            this.to_date,
            this.selectedCompany,
            this.txtBookCCY
        );
    // voucher YN EACAB004
        var get_auto = "",
            arr_auto = commoncode[6];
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
        this.exchangeRateList = await this._getExChangRateList(this.selectedCompany, this.to_date);

        const dso_bizplace_list = {
            type: 'list',
            selpro: 'SYS_SEL_BIZ_PLACE_V2',
            para: [this.mstData.TCO_COMPANY_PK, this.user.PK]
        }
        this.bizPlaceListS = await this._dsoCall(dso_bizplace_list, 'select', false)
        if (this.bizPlaceListS.length > 0) {
            this.lstBizPlace = this.bizPlaceListS[0].PK;
        }

        const dso_bizplace_list_v2 = {
            type: 'list',
            selpro: 'SYS_SEL_BIZ_PLACE_V3',
            para: [this.mstData.TCO_COMPANY_PK, this.user.PK]
        }
        this.bizPlaceList = await this._dsoCall(dso_bizplace_list_v2, 'select', false)
        if (this.bizPlaceList.length > 0) {
            this.mstData.TCO_BUSPLACE_PK = this.bizPlaceList[0].PK;
        }
    },
    mounted() {
        //this.leftSearch();
    },
    computed: {
        dtlGridCols() {
            return 12 - this.ctlCols;
        },
        rightCols() {
            return 12 - this.leftCols;
        },
        ctlHeader() {
            let head1 = [];
            head1 = [{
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
        leftHeader() {
            let head1 = [];
            head1 = [{
                    dataField: "TAC_HGTRH_PK",
                    caption: this.$t("seq"),
                    width: "auto"
                },
                {
                    dataField: "VOUCHER_NO",
                    caption: this.$t("voucher_no"),
                    width: "auto"
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t("tr_date"),
                    width: "auto",
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT
                },
                {
                    dataField: "TR_TYPE",
                    caption: this.$t("tr_type"),
                    width: "auto"
                },
                {
                    dataField: "TR_TPNM",
                    caption: this.$t("tr_tpnm"),
                    width: "auto"
                },
                {
                    dataField: "BK_TOTAL_AMT",
                    caption: this.$t("bk_total_amt"),
                    width: "auto"
                },
                {
                    dataField: "DESCRIPTION",
                    caption: this.$t("description"),
                    width: "auto"
                },
                {
                    dataField: "TR_STATUS",
                    caption: this.$t("status"),
                    width: "auto"
                },
                {
                    dataField: "CRT_BY",
                    caption: this.$t("crt_by"),
                    width: "auto"
                },
                {
                    dataField: "CANCEL_CAUSE",
                    caption: this.$t("cancel_cause"),
                    width: "auto"
                }
            ];
            return head1;
        },
        rightHeader() {
            const self = this;
            let head1 = [];
            head1 = [{
                    dataField: "TYPE_REF",
                    caption: this.$t("no"),
                    allowEditing: true,
                    width: 30
                },
                {
                    dataField: "AC_CD",
                    caption: this.$t("account_code"),
                    allowEditing: false,
                    width: 80
                },
                {
                    dataField: "AC_NM",
                    caption: this.$t("account_name"),
                    allowEditing: false,
                    width: 200
                },
                {
                    dataField: "CCY",
                    caption: this.$t("ccy"),
                    setCellValue: function (newData, value, currentRowData) {
                        self.onChangeCCY(newData, value, currentRowData);
                    },
                    lookup: {
                        displayExpr: "CODE",
                        valueExpr: "CODE",
                        dataSource: this.ccyList
                    },
                    width: 100
                },
                {
                    dataField: "TR_RATE",
                    caption: this.$t("ex_rate"),
                    width: 80,
                    setCellValue: function (newData, value, currentRowData) {
                        if (value > 0) {
                            newData.TR_RATE = value;
                            newData.BK_AMT = (
                                (currentRowData.TR_AMT * newData.TR_RATE) /
                                currentRowData.BK_EX_RATE
                            ).toFixed(self.precision);
                            newData.ACTUAL_EX_RATE = (
                                newData.BK_AMT / currentRowData.TR_AMT
                            ).toFixed(2);
                            self.sumDebitCredit();
                        }
                    }
                },
                {
                    dataField: "TR_AMT",
                    caption: this.$t("trans_amt"),
                    width: 100,
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 2)}`;
                    },
                    setCellValue: function (newData, value, currentRowData) {
                        if (value >= 0) {
                            newData.TR_AMT = value;
                            newData.BK_AMT = (
                                (newData.TR_AMT * currentRowData.TR_RATE) /
                                currentRowData.BK_EX_RATE
                            ).toFixed(self.precision);

                            newData.ACTUAL_EX_RATE = (
                                newData.BK_AMT / newData.TR_AMT
                            ).toFixed(2);
                            self.sumDebitCredit();
                        }
                    }
                },
                {
                    dataField: "BK_AMT",
                    caption: this.$t("book_amt"),
                    width: 80,
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, self.precision)}`;
                    },
                    setCellValue: function (newData, value, currentRowData) {
                        if (value > 0) {
                            newData.BK_AMT = value;
                            newData.ACTUAL_EX_RATE = (
                                newData.BK_AMT / currentRowData.TR_AMT
                            ).toFixed(2);
                            self.sumDebitCredit();
                        }
                    }
                },
                {
                    dataField: "TAX_RATE",
                    caption: this.$t("tax_rate"),
                    setCellValue: function (newData, value, currentRowData) {
                        if (value >= 0) {
                            newData.TAX_RATE = value;
                            console.log(
                                currentRowData.TR_AMT * Number("1." + newData.TAX_RATE)
                            );
                            newData.VAT_FAMT = (
                                currentRowData.TR_AMT * Number("1." + newData.TAX_RATE) -
                                currentRowData.TR_AMT
                            ).toFixed(2);

                            newData.VAT_AMT = (
                                currentRowData.BK_AMT * Number("1." + newData.TAX_RATE) -
                                currentRowData.BK_AMT
                            ).toFixed(self.precision);
                            newData.VAT_DEDUCT_FAMT = newData.VAT_FAMT;
                            newData.VAT_DEDUCT_AMT = newData.VAT_AMT;
                        }
                    },
                    lookup: {
                        displayExpr: "NAME",
                        valueExpr: "CODE",
                        dataSource: this.vatList
                    },
                    width: 0
                },
                {
                    dataField: "VAT_FAMT",
                    caption: this.$t("vat_famt"),
                    width: 0,
                    allowEditing: false,
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 2)}`;
                    }
                },
                {
                    dataField: "VAT_AMT",
                    caption: this.$t("vat_amt"),
                    width: 0,
                    allowEditing: false,
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, self.precision)}`;
                    }
                },
                {
                    dataField: "VAT_DEDUCT_FAMT",
                    caption: this.$t("vat_deduct_famt"),
                    width: 0,
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 2)}`;
                    }
                },
                {
                    dataField: "VAT_DEDUCT_AMT",
                    caption: this.$t("vat_deduct_amt"),
                    width: 0,
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, self.precision)}`;
                    }
                },
                {
                    dataField: "DESCRIPTION",
                    caption: this.$t("description"),
                    width: 200
                },
                {
                    dataField: "DESCRIPTION_LOCAL",
                    caption: this.$t("description_local"),
                    width: 200
                },
                {
                    dataField: "BK_EX_RATE",
                    caption: this.$t("book_ex_rate"),
                    width: 80
                },
                {
                    dataField: "DESCRIPTION_FOREIGN",
                    caption: this.$t("description_foreign")
                }
            ];
            return head1;
        },
        limitHeight() {
            return this.windowHeight - 100;
        },
        limitHeightLeft() {
            return this.limitHeight - 150;
        },
        limitHeightRight() {
            return this.limitHeight * 0.6 + 20;
        },
        user() {
            return this.$store.getters["auth/user"];
        }
    },
    methods: {
        onSelectionDebitChanged({
            selectedRowsData
        }) {
            this.selectedRowsData = selectedRowsData;
            let totalSumTransDebit = 0,
                totalSumBookDebit = 0;

            this.selectedDebitDatas = selectedRowsData;
            this.selectedDebitDatas.forEach(e => {
                totalSumTransDebit += parseFloat(e.TR_AMT);
                totalSumBookDebit += parseFloat(e.BK_AMT);
            });

            this.txtSumBookDebit = this._formatNumber(
                totalSumBookDebit,
                this.precision
            );
            this.txtSumTransDebit = this._formatNumber(totalSumTransDebit, 2);
        },
        onSelectionCreditChanged({
            selectedRowsData
        }) {
            this.selectedRowsData = selectedRowsData;
            let totalSumTransCredit = 0,
                totalSumBookCredit = 0;

            this.selectedCreditDatas = selectedRowsData;
            this.selectedCreditDatas.forEach(e => {
                totalSumTransCredit += parseFloat(e.TR_AMT);
                totalSumBookCredit += parseFloat(e.BK_AMT);
            });

            this.txtSumBookCredit = this._formatNumber(
                totalSumBookCredit,
                this.precision
            );
            this.txtSumTransCredit = this._formatNumber(totalSumTransCredit, 2);
        },
        sumDebitCredit() {
            self = this;
            let totalTransDebit = 0,
                totalBookDebit = 0,
                totalTransCredit = 0,
                totalBookCredit = 0;

            this.$refs.grdDebit.instance.saveEditData().then(() => {
                this.debitList.forEach(e => {
                    totalTransDebit += parseFloat(e.TR_AMT);
                    totalBookDebit += parseFloat(e.BK_AMT);
                });
                self.txt_total_debit_tr = totalTransDebit;
                self.txt_total_debit_bk = totalBookDebit;
                self.txtTotalBookDebit = self._formatNumber(
                    totalBookDebit,
                    self.precision
                );
                self.txtTotalTransDebit = self._formatNumber(totalTransDebit, 2);
            });

            this.$refs.grdCredit.instance.saveEditData().then(() => {
                this.creditList.forEach(e => {
                    totalTransCredit += parseFloat(e.TR_AMT);
                    totalBookCredit += parseFloat(e.BK_AMT);
                });
                self.txtTotalTransCredit = self._formatNumber(totalTransCredit, 2);
                self.txtTotalBookCredit = self._formatNumber(
                    totalBookCredit,
                    self.precision
                );
            });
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
            }else if (p_table_nm == "BUDGET_TYPE") {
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
            this.mstPara = [
                "_rowstatus",
                "PK",
                "TCO_COMPANY_PK",
                "AUTO_YN",
                "VOUCHER_TYPE",
                "VOUCHER_NO",
                "TR_DATE",
                "TCO_ORG_PK",
                "TAC_ABTRTYPE_PK",
                "DESCRIPTION",
                "DESCRIPTION_LOCAL",
                "DESCRIPTION_FOREIGN",
                "TR_ENCLOSE",
                "TCO_BUSPARTNER_PK",
                "TAC_EMPLOYEE_ADV_PK",
                "TR_PERSON",
                "TCO_BUSPLACE_PK"
            ];
        },
        onAddNew() {
            this.initMasterData();
            this.debitList = [];
            this.creditList = [];
            this.ctlList = [];
        },
        async onSave() {
            if (!this.$refs.entryForm.validate()) {
                //this.formIsValid=false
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
                selpro: "ac_sel_6025033_master",
                updpro: "ac_upd_6025033_master",
                para: [this.mstData.PK],
                elname: this.mstPara,
                data: this.mstData
            };
            let row = await this._dsoCall(dso, "update", false);
            if (row) {
                this.mstData = {
                    ...row
                };
                this.onSaveDebit(row.PK);
                this.onSaveCredit(row.PK);
            }
        },
        async onDelete() {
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
                    updpro: "ac_pro_6025030_confirm",
                    para: [this.mstData.PK]
                };
                const result = await this._dsoCall(dso, "process", false);
                if (result != undefined && result[0].STATUS) {
                    this.showNotification(
                        "success",
                        this.$t("confirm_sucessfull"),
                        "",
                        5000
                    );
                    this.searchMaster(this.mstData.PK);
                }
            } else if (this.action == "cancel") {
                const dso = {
                    type: "process",
                    updpro: "ac_pro_6025030_cancel",
                    para: [this.mstData.PK, p_item]
                };
                const result = await this._dsoCall(dso, "process", false);
                if (result && result[0].STATUS) {
                    this.showNotification(
                        "success",
                        this.$t("cancel_sucessfull"),
                        "",
                        5000
                    );
                    this.searchMaster(this.mstData.PK);
                }
            } else if (this.action == "replicate") {
                const dso = {
                    type: "process",
                    updpro: "AC_PRO_6025030_REPLICATE",
                    para: [this.mstData.PK, this.mstData.TCO_COMPANY_PK]
                };
                const result = await this._dsoCall(dso, "process", false);
                if (result && result[0].PK > 0) {
                    this.showNotification(
                        "success",
                        this.$t("copy_sucessfull"),
                        "",
                        5000
                    );
                    this.searchMaster(result[0].PK);
                }
            } else if (this.action == "copy") {
                const dso = {
                    type: "process",
                    updpro: "ac_pro_6025030_master_copy",
                    para: [this.mstData.PK]
                };
                const result = await this._dsoCall(dso, "process", false);
                if (result && result[0].PK > 0) {
                    this.showNotification(
                        "success",
                        this.$t("copy_sucessfull"),
                        "",
                        5000
                    );
                    this.searchMaster(result[0].PK);
                }
            } else if (this.action == "copy-detail") {
                const dso = {
                    type: "process",
                    updpro: "ac_sel_6025030_dtl_copy",
                    para: [this.selectedRowDetail.data.PK]
                };
                const result = await this._dsoCall(dso, "process", false);
                if (result && result[0].STATUS) {
                    this.showNotification(
                        "success",
                        this.$t(result[0].STATUS),
                        "",
                        5000
                    );
                    this.searchDetail(this.mstData.PK);
                }
            }
        },
        async onCancel() {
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
                this.$t("do_you_want_cancel_this_slip"), "warning", true
            );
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
            this.$refs.refConfirmDialog.showConfirm("info", "DO_YOU_WANT_REPLICATE_THIS_SLIP");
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
                if (
                    this.ctlList[i].MANDATORY_YN == "Y" &&
                    !this.ctlList[i].ITEM_CODE &&
                    this.selectedRowsData[0]._rowstatus != "d"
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
        async onSaveCtl() {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            this.$refs.grdControl.instance.saveEditData().then(async () => {
                if (!this.validateControl()) {
                    return;
                }

                const pk = "" + this.selectedRowDetail.data.PK;
                if (pk.indexOf("-") > 0) {
                    this.onSave();
                } else {
                    this.saveDsoCtl();
                }
            });
        },
        async saveDsoCtl() {
            if (this.ctlList.length == 0) {
                return;
            }
            if (!this.validateControl()) {
                return;
            }
            let tac_bprvpvd_pk = "";
            if (this.selectedRowDetail.data.DRCR_TYPE == "D") {
                this.debitList.forEach(e => {
                    if (e.DRCR_ORD == this.selectedRowDetail.data.DRCR_ORD) {
                        tac_bprvpvd_pk = e.PK;
                    }
                });
            } else if (this.selectedRowDetail.data.DRCR_TYPE == "C") {
                this.creditList.forEach(e => {
                    if (e.DRCR_ORD == this.selectedRowDetail.data.DRCR_ORD) {
                        tac_bprvpvd_pk = e.PK;
                    }
                });
            }
            if (!tac_bprvpvd_pk) {
                return this.showNotification(
                    "warning",
                    "some_thing_wrong_with_control_item",
                    "",
                    3000
                );
            }
            this.ctlList.forEach(e => {
                if (e._rowstatus == "u") {
                    e.TAC_BPRVPVD_PK = tac_bprvpvd_pk;
                }
                this.ctlList_formatNumber("C");
            });
            const dso = {
                type: "grid",
                selpro: "ac_sel_6025033_ctl_item",
                updpro: "ac_upd_6025033_ctl_item",
                para: [
                    tac_bprvpvd_pk,
                    this.selectedRowDetail.data.TAC_ABACCTCODE_PK,
                    this.selectedRowDetail.data.DRCR_TYPE
                ],
                elname: [
                    "_rowstatus",
                    "PK",
                    "TAC_BPRVPVD_PK",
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
        onAddNewDebit() {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            this.multiSelectMode = true;
            this.selectedGrid = "D";
            this.openAccountDialog();
        },
        async onSaveDebit(p_tac_bprvpv_pk) {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            if (!this.validateControl()) {
                return;
            }
            if (!p_tac_bprvpv_pk) {
                return this.onSave();
            }
            this.debitList.forEach(e => {
                e.TAC_BPRVPV_PK = this.mstData.PK;
            });
            const dso = {
                type: "grid",
                selpro: "ac_sel_6025033_detail",
                updpro: "ac_upd_6025033_detail",
                para: [p_tac_bprvpv_pk, "D"],
                elname: [
                    "_rowstatus",
                    "PK",
                    "TAC_BPRVPV_PK",
                    "TAC_ABACCTCODE_PK",
                    "TYPE_REF",
                    "CCY",
                    "TR_RATE",
                    "TR_AMT",
                    "BK_AMT",
                    "BK_EX_RATE",
                    "DESCRIPTION",
                    "DESCRIPTION_LOCAL",
                    "DESCRIPTION_FOREIGN",
                    "DRCR_TYPE",
                    "DRCR_ORD",
                    "TAX_RATE",
                    "VAT_FAMT",
                    "VAT_AMT",
                    "VAT_DEDUCT_FAMT",
                    "VAT_DEDUCT_AMT"
                ],
                requirecol: ["TYPE_REF", "CCY", "TR_AMT", "BK_AMT", "TR_RATE"],
                data: this.debitList
            };
            this.$refs.grdDebit.instance.saveEditData().then(async () => {
                const result = await this._dsoCall(dso, "update", false);
                if (result) {
                    this.debitList = result;
                    if (this.selectedRowDetail.data.DRCR_TYPE == "D") {
                        this.saveDsoCtl();
                    }
                }
            });
            this.sumDebitCredit();
        },
        onDeleteDebit() {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            if (this.selectedRowDetail.rowIndex == undefined) {
                return this.showNotification(
                    "warning",
                    this.$t("please_select_row_to_delete"),
                    "",
                    5000
                );
            }
            if (this.selectedRowDetail.data.DRCR_TYPE != "D") {
                return this.showNotification(
                    "warning",
                    this.$t("please_select_row_to_delete"),
                    "",
                    5000
                );
            }
            this.debitList.forEach((e, idx) => {
                if (e.PK == this.selectedRowDetail.data.PK) {
                    if (e._rowstatus == "u" || e._rowstatus == "") {
                        e._rowstatus = "d";
                        this.setMarkedDeleteRowColor("grdDebit", true, idx);
                    } else if (e._rowstatus == "i") {
                        this.debitList.splice(idx, 1);
                    } else if (e._rowstatus == "d") {
                        e._rowstatus = "u";
                        this.setMarkedDeleteRowColor("grdDebit", false, idx);
                    }
                }
            });
        },
        onCopyDebit() {
            if (this.mstData.TR_STATUS != "1") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            if (this.selectedRowDetail.rowIndex == undefined) {
                return this.showNotification(
                    "warning",
                    this.$t("please_select_row_to_copy"),
                    "",
                    5000
                );
            }
            if (this.selectedRowDetail.data.DRCR_TYPE != "D") {
                return this.showNotification(
                    "warning",
                    this.$t("please_select_row_to_copy"),
                    "",
                    5000
                );
            }
            this.action = "copy-detail";
            this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_copy"));
        },
        onUpDebit() {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            if (this.selectedRowDetail.data.DRCR_TYPE != "D") {
                return this.showNotification(
                    "warning",
                    this.$t("please_select_row_to_move"),
                    "",
                    5000
                );
            }
            if (this.debitList.length <= 1) {
                return;
            }
            this.debitList.forEach((e, idx) => {
                if (e.PK == this.selectedRowDetail.data.PK) {
                    if (idx > 0) {
                        this.debitList[idx].DRCR_ORD = idx - 1;
                        this.debitList[idx - 1].DRCR_ORD = idx;
                        if (this.debitList[idx]._rowstatus != "i") {
                            this.debitList[idx]._rowstatus = "u";
                        }
                        if (this.debitList[idx - 1]._rowstatus != "i") {
                            this.debitList[idx - 1]._rowstatus = "u";
                        }
                        this.debitList = this._arrayMove(this.debitList, idx, idx - 1);
                        return;
                    }
                }
            });
        },
        onDownDebit() {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            if (this.selectedRowDetail.data.DRCR_TYPE != "D") {
                return this.showNotification(
                    "warning",
                    this.$t("please_select_row_to_move"),
                    "",
                    5000
                );
            }
            if (this.debitList.length <= 1) {
                return;
            }
            this.debitList.forEach((e, idx) => {
                if (e.PK == this.selectedRowDetail.data.PK) {
                    if (idx < this.debitList.length - 1) {
                        this.debitList[idx].DRCR_ORD = idx + 1;
                        this.debitList[idx + 1].DRCR_ORD = idx;
                        if (this.debitList[idx]._rowstatus != "i") {
                            this.debitList[idx]._rowstatus = "u";
                        }
                        if (this.debitList[idx + 1]._rowstatus != "i") {
                            this.debitList[idx + 1]._rowstatus = "u";
                        }
                        this.debitList = this._arrayMove(this.debitList, idx, idx + 1);
                        return;
                    }
                }
            });
        },
        onAdjustExRate() {},
        onAddNewCredit() {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            this.multiSelectMode = true;
            this.selectedGrid = "C";
            this.openAccountDialog();
        },
        async onSaveCredit(p_tac_bprvpv_pk) {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            if (!this.validateControl()) {
                return;
            }
            if (!p_tac_bprvpv_pk) {
                return this.onSave();
            }

            this.creditList.forEach(e => {
                e.TAC_BPRVPV_PK = this.mstData.PK;
            });
            const dso = {
                type: "grid",
                selpro: "ac_sel_6025033_detail",
                updpro: "ac_upd_6025033_detail",
                para: [p_tac_bprvpv_pk, "C"],
                elname: [
                    "_rowstatus",
                    "PK",
                    "TAC_BPRVPV_PK",
                    "TAC_ABACCTCODE_PK",
                    "TYPE_REF",
                    "CCY",
                    "TR_RATE",
                    "TR_AMT",
                    "BK_AMT",
                    "BK_EX_RATE",
                    "DESCRIPTION",
                    "DESCRIPTION_LOCAL",
                    "DESCRIPTION_FOREIGN",
                    "DRCR_TYPE",
                    "DRCR_ORD",
                    "TAX_RATE",
                    "VAT_FAMT",
                    "VAT_AMT",
                    "VAT_DEDUCT_FAMT",
                    "VAT_DEDUCT_AMT"
                ],
                requirecol: ["TYPE_REF", "CCY", "TR_AMT", "BK_AMT", "TR_RATE"],
                data: this.creditList
            };
            this.$refs.grdCredit.instance.saveEditData().then(async () => {
                const result = await this._dsoCall(dso, "update", false);
                if (result) {
                    this.creditList = result;
                    if (this.selectedRowDetail.data.DRCR_TYPE == "C") {
                        this.saveDsoCtl();
                    }
                }
            });
            this.sumDebitCredit();
        },
        onDeleteCredit() {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            if (this.selectedRowDetail.rowIndex == undefined) {
                return this.showNotification(
                    "warning",
                    this.$t("please_select_row_to_delete"),
                    "",
                    5000
                );
            }
            if (this.selectedRowDetail.data.DRCR_TYPE != "C") {
                return this.showNotification(
                    "warning",
                    this.$t("please_select_row_to_delete"),
                    "",
                    5000
                );
            }
            this.creditList.forEach((e, idx) => {
                if (e.PK == this.selectedRowDetail.data.PK) {
                    if (e._rowstatus == "u" || e._rowstatus == "") {
                        e._rowstatus = "d";
                        this.setMarkedDeleteRowColor("grdCredit", true, idx);
                    } else if (e._rowstatus == "i") {
                        this.creditList.splice(idx, 1);
                    } else if (e._rowstatus == "d") {
                        e._rowstatus = "u";
                        this.setMarkedDeleteRowColor("grdCredit", false, idx);
                    }
                }
            });
        },
        onCopyCredit() {
            if (this.mstData.TR_STATUS != "1") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            if (this.selectedRowDetail.rowIndex == undefined) {
                return this.showNotification(
                    "warning",
                    this.$t("please_select_row_to_copy"),
                    "",
                    5000
                );
            }
            if (this.selectedRowDetail.data.DRCR_TYPE != "C") {
                return this.showNotification(
                    "warning",
                    this.$t("please_select_row_to_copy"),
                    "",
                    5000
                );
            }
            this.action = "copy-detail";
            this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_copy"));
        },
        onUpCredit() {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            if (this.selectedRowDetail.data.DRCR_TYPE != "C") {
                return this.showNotification(
                    "warning",
                    this.$t("please_select_row_to_move"),
                    "",
                    5000
                );
            }
            if (this.creditList.length <= 1) {
                return;
            }
            this.creditList.forEach((e, idx) => {
                if (e.PK == this.selectedRowDetail.data.PK) {
                    if (idx > 0) {
                        this.creditList[idx].DRCR_ORD = idx - 1;
                        this.creditList[idx - 1].DRCR_ORD = idx;
                        if (this.creditList[idx]._rowstatus != "i") {
                            this.creditList[idx]._rowstatus = "u";
                        }
                        if (this.creditList[idx - 1]._rowstatus != "i") {
                            this.creditList[idx - 1]._rowstatus = "u";
                        }
                        this.creditList = this._arrayMove(this.creditList, idx, idx - 1);
                        return;
                    }
                }
            });
        },
        onDownCredit() {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            if (this.selectedRowDetail.data.DRCR_TYPE != "C") {
                return this.showNotification(
                    "warning",
                    this.$t("please_select_row_to_move"),
                    "",
                    5000
                );
            }
            if (this.creditList.length <= 1) {
                return;
            }
            this.creditList.forEach((e, idx) => {
                if (e.PK == this.selectedRowDetail.data.PK) {
                    if (idx < this.creditList.length - 1) {
                        this.creditList[idx].DRCR_ORD = idx + 1;
                        this.creditList[idx + 1].DRCR_ORD = idx;
                        if (this.creditList[idx]._rowstatus != "i") {
                            this.creditList[idx]._rowstatus = "u";
                        }
                        if (this.creditList[idx + 1]._rowstatus != "i") {
                            this.creditList[idx + 1]._rowstatus = "u";
                        }
                        this.creditList = this._arrayMove(this.creditList, idx, idx + 1);
                        return;
                    }
                }
            });
        },
        onDisplayTab(obj) {
            switch (obj) {
                case "PERSONAL": {
                    this.showPersonal = !this.showPersonal;
                    break;
                }
                case "CONTRACT": {
                    this.showContract = !this.showContract;
                    break;
                }
                case "FLAG": {
                    this.showFlag = !this.showFlag;
                    break;
                }
                case "SALARY": {
                    this.showSalary = !this.showSalary;
                    break;
                }
                case "EXP": {
                    this.showExp = !this.showExp;
                    break;
                }
                case "EDU": {
                    this.showEdu = !this.showEdu;
                    break;
                }
                case "OTHER": {
                    this.showOther = !this.showOther;
                    break;
                }
            }
        },
        updateRowStatusDebit(row) {
            if (!row.cancel) {
                if (row.data._rowstatus != "i") {
                    row.data._rowstatus = "u";
                }
            }
        },
        updateRowStatusCredit(row) {
            if (!row.cancel) {
                if (row.data._rowstatus != "i") {
                    row.data._rowstatus = "u";
                }
            }
        },
        updateRowStatusControl(row) {
            this.ctlList_formatNumber("F");
            if (!row.cancel) {
                if (row.data._rowstatus != "i") {
                    row.data._rowstatus = "u";
                }
            }
        },
        onRowClickDebit(row) {
            if (row.rowType == "data") {
                this.selectedRowDetail = {
                    ...row
                };
                if (row.data.TAC_ABACCTCODE_PK === "") {
                    this.txtAccountCodePK = "";
                } else {
                    this.txtAccountCodePK = row.data.TAC_ABACCTCODE_PK.toString();
                }
                this.searchCtl(
                    row.data.PK,
                    row.data.TAC_ABACCTCODE_PK,
                    row.data.DRCR_TYPE
                );
            }
        },
        onRowClickCredit(row) {
            if (row.rowType == "data") {
                this.selectedRowDetail = {
                    ...row
                };
                if (row.data.TAC_ABACCTCODE_PK === "") {
                    this.txtAccountCodePK = "";
                } else {
                    this.txtAccountCodePK = row.data.TAC_ABACCTCODE_PK.toString();
                }
                this.searchCtl(
                    row.data.PK,
                    row.data.TAC_ABACCTCODE_PK,
                    row.data.DRCR_TYPE
                );
            }
        },
        cellDebitDblClick(row) {
            if (
                row.column.dataField === "AC_CD" ||
                row.column.dataField === "AC_NM"
            ) {
                this.multiSelectMode = false;
                this.selectedGrid = "D";
                this.selectedRow = row;
                this.openAccountDialog();
            }
        },
        cellCreditDblClick(row) {
            if (
                row.column.dataField === "AC_CD" ||
                row.column.dataField === "AC_NM"
            ) {
                this.multiSelectMode = false;
                this.selectedGrid = "C";
                this.selectedRow = row;
                this.openAccountDialog();
            }
        },
        onRowClickLeft(row) {
            this.searchMaster(row.data.PK);
        },
        cellControlDblClick(row) {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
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
                this.dynamicFromDate = new Date().toISOString().substr(0, 4) + "0101";
                this.moreParas = [this.mstData.TCO_BUSPARTNER_PK];
                this.autoSearch = false;
                this.$refs.refDynamicDialog.dialogIsShow = true;
            } else if (this.selectedRow.data.ITEM_ALIAS == 'APPLY INVOICE') {
                this.accountItem = {
                    PK: this.selectedRowDetail.data.TAC_ABACCTCODE_PK,
                    CODE: this.selectedRowDetail.data.AC_CD,
                    NAME: this.selectedRowDetail.data.AC_NM
                };
                this.PartnerItem = {
                    PK: this.mstData.TCO_BUSPARTNER_PK,
                    CODE: this.mstData.PARTNER_ID,
                    NAME: this.mstData.PARTNER_NAME
                };
                this.getCcy = this.selectedRowDetail.data.CCY;
                this.$refs.ctrlapplyinvoice.dialogIsShow = true;
            }else if (this.selectedRow.data.ITEM_ALIAS == "BUDGET TYPE") {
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
                    this.ctlList[i].ITEM_CODE = SERIAL_NO;
                } else if (ctlList_ITEM_ALIAS == 'APPLY INVOICE') {
                    this.ctlList[i].ITEM_CODE = item.INVOICE_NO + ' [ ' + item.CCY + ' ][ ' + item.END_TRANS_AMT2 + ' ]';
                } else if (this.ctlList[i].TAC_ABACCTITEM_PK == "-1") {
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
        initMasterData() {
            this.mstData = {
                _rowstatus: "i",
                PK: "",
                TAC_HGTRH_PK: "",
                CRT_BY: "",
                CRT_DT: "",
                MOD_BY: "",
                MOD_DT: "",
                DESCRIPTION: this.transTypeList.length ? this.transTypeList[0].DESCRIPT : "",
                DESCRIPTION_LOCAL: this.transTypeList.length ? this.transTypeList[0].DESCRIPTLOCAL : "",
                DESCRIPTION_FOREIGN: this.transTypeList.length ? this.transTypeList[0].DESCRIPTKOR : "",
                TR_ENCLOSE: "",
                TCO_ORG_PK: this.user.TCO_ORG_PK,
                PARTNER_ID: "",
                PARTNER_NAME: "",
                TCO_BUSPARTNER_PK: "",
                TAC_EMPLOYEE_ADV_PK: "",
                TR_PERSON: "",
                TCO_COMPANY_PK: this.user.TCO_COMPANY_PK,
                AUTO_YN: this._getAutoYn,
                TRANS_NAME: this.transTypeList.length ?
                    this.transTypeList[0].TR_TYPE +
                    " - " +
                    this.transTypeList[0].TR_TPNM :
                    "",
                TAC_ABTRTYPE_PK: this.transTypeList.length ?
                    this.transTypeList[0].PK :
                    "",
                TR_STATUS: "N",
                VOUCHER_NO: "",
                VOUCHER_TYPE: this.selectedSearchVoucher,
                TR_DATE: this._formatDateToSave(new Date()),
                TCO_BUSPLACE_PK: this.lstBizPlace
            };
            this.debitList = [];
            this.creditList = [];
            this.txtTotalTransDebit = 0;
            this.txtTotalBookDebit = 0;
            this.txtTotalBookCredit = 0;
            this.txtTotalTransCredit = 0;
            this.txtSumTransCredit = 0;
            this.txtSumTransDebit = 0;
            this.txtSumBookDebit = 0;
            this.txtSumBookCredit = 0;
        },
        async leftSearch() {
            const dso = {
                type: "grid",
                selpro: "ac_sel_6025033_search",
                para: [
                    this.selectedCompany,
                    this.from_date,
                    this.to_date,
                    this.selectedStatus,
                    this.txtSearchSeq,
                    this.txtSearchVoucherNo,
                    this.selectedSearchVoucher,
                    this.txtSearchCreateBy,
                    this.txtSearchDescription,
                    this.lstBizPlace
                ]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.leftDataList = result;
            } else {
                this.leftDataList = [];
            }
        },
        toggleLeft() {
            if (this.showLeft == true) {
                this.showLeft = false;
                this.leftCols = 0;
            } else {
                this.showLeft = true;
                this.leftCols = 3;
                this.$refs.leftDataGrid.instance.refresh();
            }
        },
        toggleCtl() {
            if (this.showCtl == true) {
                this.showCtl = false;
                this.ctlCols = 0;
            } else {
                this.showCtl = true;
                this.ctlCols = 5;
            }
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
        openAccountDialog() {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            this.$refs.accountDialog.dialogIsShow = true;
        },
        openTransactionTypeDialog() {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }
            this.$refs.transTypeDialog.dialogIsShow = true;
        },
        openPartnerDialog(type) {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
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
        openEmployeeDialog() {
            if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                return this.showNotification(
                    "warning",
                    this.$t("cannot_modify_this_slip"),
                    "",
                    5000
                );
            }

            this.dialogTitle = this.$t("employee_list");
            this.codeLabel = this.$t("employee_id");
            this.nameLabel = this.$t("employee_name");
            this.dynamicHeader = this.BuildDynamicHeader("TAC_EMPLOYEE_ADV");
            this.procedure = "ac_sel_employee_adv";
            this.autoSearch = false;
            this.$refs.refEmployeeAdvDialog.dialogIsShow = true;
        },
        mappingTransType(item) {
            if (item) {
                if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                    return this.showNotification(
                        "warning",
                        this.$t("slip_was_confirmed_or_approved_cannot_change"),
                        "",
                        4000
                    );
                }

                this.mstData.TRANS_NAME =
                    item.trans.TR_TYPE + " - " + item.trans.TR_TPNM;
                this.mstData.TAC_ABTRTYPE_PK = item.trans.PK;
                let ord = 0;
                if (this.debitList.length > 0) {
                    ord = this.debitList[this.debitList.length - 1].DRCR_ORD;
                }
                item.debit.forEach(e => {
                    ord++;
                    this.debitList.push({
                        _rowstatus: "i",
                        PK: this._uniqueID(),
                        TAC_HGTRH_PK: this.mstData.PK,
                        AC_CD: e.AC_CD,
                        AC_NM: e.AC_NM,
                        TAC_ABACCTCODE_PK: e.PK,
                        TYPE_REF: 1,
                        DRCR_TYPE: "D",
                        DRCR_ORD: ord,
                        CCY: e.CCY,
                        TR_AMT: 0,
                        BK_AMT: 0,
                        TR_RATE: this.getExchangeRate(e.CCY),
                        BK_EX_RATE: this.txtBookExRate,
                        DESCRIPTION: this.mstData.DESCRIPTION,
                        DESCRIPTION_LOCAL: this.mstData.DESCRIPTION_LOCAL,
                        DESCRIPTION_FOREIGN: this.mstData.DESCRIPTION_FOREIGN
                    });
                });
                ord = 0;
                if (this.creditList.length > 0) {
                    ord = this.creditList[this.creditList.length - 1].DRCR_ORD;
                }
                item.credit.forEach(e => {
                    ord++;
                    this.creditList.push({
                        _rowstatus: "i",
                        PK: this._uniqueID(),
                        TAC_HGTRH_PK: this.mstData.PK,
                        AC_CD: e.AC_CD,
                        AC_NM: e.AC_NM,
                        TAC_ABACCTCODE_PK: e.PK,
                        TYPE_REF: 1,
                        DRCR_TYPE: "C",
                        DRCR_ORD: ord,
                        CCY: e.CCY,
                        TR_AMT: 0,
                        BK_AMT: 0,
                        TR_RATE: this.getExchangeRate(e.CCY),
                        BK_EX_RATE: this.txtBookExRate,
                        DESCRIPTION: this.mstData.DESCRIPTION,
                        DESCRIPTION_LOCAL: this.mstData.DESCRIPTION_LOCAL,
                        DESCRIPTION_FOREIGN: this.mstData.DESCRIPTION_FOREIGN
                    });
                });
            }
        },
        getExchangeRate(p_ccy) {
            for (let i = 0; i < this.exchangeRateList.length; i++) {
                if (this.exchangeRateList[i].CCY == p_ccy) {
                    return this.exchangeRateList[i].TTM_RATE;
                }
            }
        },
        mappingAccount(item) {
            if (!this.multiSelectMode) {
                if (this.selectedGrid == "D") {
                    const userIdx = this.debitList.findIndex(
                        x => x.PK === this.selectedRow.data.PK
                    );

                    if (userIdx > -1) {
                        this.debitList[userIdx].AC_CD = item.AC_CD;
                        this.debitList[userIdx].AC_NM = item.AC_NM;
                        this.debitList[userIdx].TAC_ABACCTCODE_PK = item.PK;
                        if (
                            this.mstData.DESCRIPTION != "" &&
                            this.debitList[userIdx].DESCRIPTION == ""
                        ) {
                            this.debitList[userIdx].DESCRIPTION = this.mstData.DESCRIPTION;
                            this.debitList[
                                userIdx
                            ].DESCRIPTION_LOCAL = this.mstData.DESCRIPTION_LOCAL;
                            this.debitList[userIdx].DESCRIPTION_FOREIGN ==
                                this.mstData.DESCRIPTION_FOREIGN;
                        }
                        if (this.debitList[userIdx]._rowstatus != "i") {
                            this.debitList[userIdx]._rowstatus = "u";
                        }
                    }
                } else {
                    const userIdx = this.creditList.findIndex(
                        x => x.PK === this.selectedRow.data.PK
                    );

                    if (userIdx > -1) {
                        this.creditList[userIdx].AC_CD = item.AC_CD;
                        this.creditList[userIdx].AC_NM = item.AC_NM;
                        this.creditList[userIdx].TAC_ABACCTCODE_PK = item.PK;

                        this.creditList[userIdx].TR_AMT = this.txt_total_debit_tr;
                        this.creditList[userIdx].BK_AMT = this.txt_total_debit_bk;
                        if (
                            this.mstData.DESCRIPTION != "" &&
                            this.creditList[userIdx].DESCRIPTION == ""
                        ) {
                            this.creditList[userIdx].DESCRIPTION = this.mstData.DESCRIPTION;
                            this.creditList[
                                userIdx
                            ].DESCRIPTION_LOCAL = this.mstData.DESCRIPTION_LOCAL;
                            this.creditList[userIdx].DESCRIPTION_FOREIGN ==
                                this.mstData.DESCRIPTION_FOREIGN;
                        }
                        if (this.creditList[userIdx]._rowstatus != "i") {
                            this.creditList[userIdx]._rowstatus = "u";
                        }
                    }
                }
            } else {
                let ord = 0;
                if (this.selectedGrid == "D") {
                    if (this.debitList.length > 0) {
                        ord = this.debitList[this.debitList.length - 1].DRCR_ORD;
                    }
                    item.forEach(e => {
                        ord++;
                        this.debitList.push({
                            _rowstatus: "i",
                            PK: this._uniqueID(),
                            TAC_HGTRH_PK: this.mstData.PK,
                            AC_CD: e.AC_CD,
                            AC_NM: e.AC_NM,
                            TAC_ABACCTCODE_PK: e.PK,
                            TYPE_REF: 1,
                            DRCR_TYPE: "D",
                            DRCR_ORD: ord,
                            CCY: e.CCY,
                            TR_AMT: 0,
                            BK_AMT: 0,
                            TR_RATE: this.getExchangeRate(e.CCY),
                            BK_EX_RATE: this.txtBookExRate,
                            DESCRIPTION: this.mstData.DESCRIPTION,
                            DESCRIPTION_LOCAL: this.mstData.DESCRIPTION_LOCAL,
                            DESCRIPTION_FOREIGN: this.mstData.DESCRIPTION_FOREIGN
                        });
                    });
                } else {
                    if (this.creditList.length > 0) {
                        ord = this.creditList[this.creditList.length - 1].DRCR_ORD;
                    }
                    item.forEach(e => {
                        ord++;
                        this.creditList.push({
                            _rowstatus: "i",
                            PK: this._uniqueID(),
                            TAC_HGTRH_PK: this.mstData.PK,
                            AC_CD: e.AC_CD,
                            AC_NM: e.AC_NM,
                            TAC_ABACCTCODE_PK: e.PK,
                            TYPE_REF: 1,
                            DRCR_TYPE: "C",
                            DRCR_ORD: ord,
                            CCY: e.CCY,
                            TR_AMT: this.txt_total_debit_tr,
                            BK_AMT: this.txt_total_debit_bk,
                            TR_RATE: this.getExchangeRate(e.CCY),
                            BK_EX_RATE: this.txtBookExRate,
                            DESCRIPTION: this.mstData.DESCRIPTION,
                            DESCRIPTION_LOCAL: this.mstData.DESCRIPTION_LOCAL,
                            DESCRIPTION_FOREIGN: this.mstData.DESCRIPTION_FOREIGN
                        });
                    });
                }
            }
        },
        mappingPartner(item) {
            if (this.partnerDialogType == "master") {
                this.mstData.PARTNER_NAME = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                this.mstData.PARTNER_ID = item.PARTNER_ID;
                this.mstData.TCO_BUSPARTNER_PK = item.PK;
            } else if (this.partnerDialogType == "control") {
                if (this.selectedRow.data.TAC_ABACCTITEM_PK == "-1") {
                    const idx = this.ctlList.findIndex(
                        x => x.PK === this.selectedRow.data.PK
                    );

                    if (idx > -1) {
                        this.ctlList[idx].ITEM_CODE = item.PARTNER_ID;
                        this.ctlList[idx].ITEM_NAME = item.PARTNER_NAME;
                        this.ctlList[idx].TABLE_NM = "TCO_BUSPARTNER";
                        this.ctlList[idx].TABLE_PK = item.PK;
                        if (this.ctlList[idx]._rowstatus != "i") {
                            this.ctlList[idx]._rowstatus = "u";
                        }
                    }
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
                    if (this.ctlList[idx]._rowstatus != "i") {
                        this.ctlList[idx]._rowstatus = "u";
                    }
                }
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
                if (this.ctlList[idx]._rowstatus != "i") {
                    this.ctlList[idx]._rowstatus = "u";
                }
            }
        },
        callBackEmployeeAdvDialog(item) {
            this.mstData.TR_PERSON = item.CODE + " - " + item.NAME;
            this.mstData.TAC_EMPLOYEE_ADV_PK = item.PK;
        },
        onChangeBizPlace() {
            if (this.ctlList.length > 0 && (this.mstData.TR_STATUS == "1" || this.mstData.TR_STATUS == "N")) {
                this.ctlList.forEach(e => {
                    if (e.ITEM_ALIAS == "BIZ PLACE") {
                        let loc_id = "",
                            loc_nm = "";
                        this.bizPlaceList.forEach(k => {
                            if (k.PK == this.mstData.TCO_BUSPLACE_PK) {
                                loc_id = k.NAME;
                                loc_nm = k.TEXT;
                            }
                        });
                        e.ITEM_CODE = loc_id;
                        e.ITEM_NAME = loc_nm;
                        e.TABLE_PK = this.mstData.TCO_BUSPLACE_PK;
                        e._rowstatus = "u";
                    }
                });
            }
        },
        async onChangeCompany() {
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.mstData.TCO_COMPANY_PK, this.user.PK]
            }
            this.bizPlaceListS = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceListS.length > 0) {
                this.lstBizPlace = this.bizPlaceListS[0].PK;
            }

            const dso_bizplace_list_v2 = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V3',
                para: [this.mstData.TCO_COMPANY_PK, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list_v2, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.mstData.TCO_BUSPLACE_PK = this.bizPlaceList[0].PK;
            }
        },
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY",
                para: [this.user.PK]
            };
            const rows = await this._dsoCall(dso, "select", false);
            if (rows.length > 0) {
                this.companyList = rows;
                this.selectedCompany = this.companyList[0].PK;
            } else {
                this.companyList = [];
                this.selectedCompany = "";
            }
        },
        async searchMaster(p_tac_bprvpv_pk) {
            const dso = {
                type: "control",
                selpro: "ac_sel_6025033_master",
                para: [p_tac_bprvpv_pk]
            };
            let row = await this._dsoCall(dso, "select", false);

            if (row) {
                this.mstData = {
                    ...row
                };
                this.searchDetail(p_tac_bprvpv_pk);
            }
        },
        async searchMasterSeq(p_tac_hgtrh_pk) {
            const dso = {
                type: "control",
                selpro: "ac_sel_6025033_master_seq",
                para: [p_tac_hgtrh_pk]
            };
            let row = await this._dsoCall(dso, "select", false);

            if (row) {
                this.mstData = {
                    ...row
                };
                this.searchDetail(this.mstData.PK);
            }
        },
        async searchDetail(p_tac_bprvpv_pk) {
            let dso = {
                type: "grid",
                selpro: "ac_sel_6025033_detail",
                para: [p_tac_bprvpv_pk, "D"]
            };
            let rows = await this._dsoCall(dso, "select", false);
            if (rows.length > 0) {
                this.debitList = rows;
            } else {
                this.debitList = [];
            }

            dso = {
                type: "grid",
                selpro: "ac_sel_6025033_detail",
                para: [p_tac_bprvpv_pk, "C"]
            };
            rows = await this._dsoCall(dso, "select", false);
            if (rows.length > 0) {
                this.creditList = rows;
            } else {
                this.creditList = [];
            }
            this.sumDebitCredit();
        },

        async searchCtl(p_tac_bprvpvd_pk, p_tac_abacctcode_pk, p_drcr_type) {
            p_tac_bprvpvd_pk =
                p_tac_bprvpvd_pk.toString().indexOf("-") > 0 ? "" : p_tac_bprvpvd_pk;
            let dso = {
                type: "grid",
                selpro: "ac_sel_6025033_ctl_item",
                para: [p_tac_bprvpvd_pk, p_tac_abacctcode_pk, p_drcr_type]
            };
            let rows = await this._dsoCall(dso, "select", false);
            if (rows.length > 0) {
                this.ctlList = rows;
                this.showCtl = true;
                this.ctlCols = 5;
                if (
                    this.ctlList.length > 0 &&
                    (this.mstData.TR_STATUS == "1" || this.mstData.TR_STATUS == "N")
                ) {
                    this.ctlList.forEach(e => {
                        if (!e.ITEM_CODE && this.mstData.TCO_BUSPARTNER_PK > 0)
                            if (e.ITEM_ALIAS == "CUSTOMER") {
                                e.ITEM_CODE = this.mstData.PARTNER_ID;
                                e.ITEM_NAME = this.mstData.PARTNER_NAME;
                                e.TABLE_NM = "TCO_BUSPARTNER";
                                e.TABLE_PK = this.mstData.TCO_BUSPARTNER_PK;
                                e._rowstatus = "u";
                            } else if (e.ITEM_ALIAS == "CUSTOMER NAME") {
                            e.ITEM_CODE = this.mstData.PARTNER_NAME;
                            e.TABLE_NM = "TCO_BUSPARTNER";
                            e.TABLE_PK = this.mstData.TCO_BUSPARTNER_PK;
                            e._rowstatus = "u";
                        } else if (e.ITEM_ALIAS == "BIZ PLACE") {
                            let loc_id = "",
                                loc_nm = "";
                            this.bizPlaceList.forEach(k => {
                                if (k.PK === this.mstData.TCO_BUSPLACE_PK) {
                                    loc_id = k.NAME;
                                    loc_nm = k.TEXT;
                                }
                            });
                            e.ITEM_CODE = loc_id;
                            e.ITEM_NAME = loc_nm;
                            e.TABLE_NM = "TCO_BUSPLACE";
                            e.TABLE_PK = this.mstData.TCO_BUSPLACE_PK;
                            e._rowstatus = "u";
                        }
                    });
                }
                this.ctlList_formatNumber("F");
            } else {
                this.ctlList = [];
                this.showCtl = false;
                this.ctlCols = 0;
            }
        },
        async print() {
            if (this.mstData.TAC_HGTRH_PK == "") return;
            var company_info = this.companyList.find(x => x.PK == this.mstData.TCO_COMPANY_PK);
            const lst_print_amt_info = await this._getCommonCode("TPS0055", 0);
            const print_amt_info = lst_print_amt_info.find(x => x.DEF_YN == "Y");
            const lst_CIRCULARS = await this._getCommonCode("AC150001", 0);
            const CIRCULARS_info = lst_CIRCULARS[0].CODE;
            var report_info = this.reportTypeList.find(x => x.CODE == this.selectedReportType);
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "GFQC0016";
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
                P_MASTER_PK: this.mstData.PK,
                P_CIRCULARS: CIRCULARS_info,
                P_PRINT_AMOUNT: print_amt_info.CODE,
                P_BOOK_CCY: this.txtBookCCY
            }];
            var file_nm = report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
    }
};
</script>
