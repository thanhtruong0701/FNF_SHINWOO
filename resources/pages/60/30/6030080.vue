<template>
<v-container fluid class="pa-0">
    <v-row no-gutters>
        <v-col cols="12">
            <!-- Search Panel -->
            <v-row align="center" justify="center">
                <v-col cols="12">
                    <v-card outlined tile>
                        <v-container fluid class="pt-0">
                            <v-row dense>
                                <!-- Company -->
                                <v-col cols="3" class="pb-2">
                                    <v-row dense>
                                        <v-col cols="6" class="py-1">
                                            <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="onChangeCompany"/>
                                        </v-col>
                                        <v-col cols="6">
                                            <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK"/>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <!-- Language -->
                                <v-col cols="2" class="pb-2">
                                    <BaseSelect outlined :label="$t('language')" v-model="selectedLang" :lstData="languageList" item-text="NAME" item-value="CODE"/>
                                </v-col>
                                <!-- Check All - Business -->
                                <v-col cols="1" class="pb-2">
                                    <BaseCheckbox :label="$t('check_all')" v-model="txtChk_All" true-value="Y" false-value="N"></BaseCheckbox>
                                    <!-- <v-checkbox dense hide-details class="mt-0 mr-2" :label="$t('check_all')"></v-checkbox> -->
                                </v-col>
                                <v-col cols="2">
                                    <BaseSelect outlined v-model="selectedDNDT" :lstData="dndtList" item-text="NAME" item-value="CODE"/>
                                </v-col>
                                <!-- Status -->
                                <v-col cols="2" class="pb-2">
                                    <BaseSelect outlined :label="$t('status')" v-model="status" :lstData="statusList" item-text="TEXT" item-value="VALUE" @change="search"/>
                                </v-col>
                                <!-- Report Type -->
                                <v-col cols="2" class="pb-2">
                                    <BaseSelect outlined :label="$t('report_type')" v-model="selectedReportType" :lstData="reportTypeList" item-text="NAME" item-value="CODE" @change="search"/>
                                </v-col>
                            </v-row>
                            <v-row dense>
                                <!-- Proposed From -->
                                <v-col cols="1" class="pb-2" v-show="dateType=='month'">
                                    <BaseDatePicker outlined v-model="month" :label="$t('month')" month default></BaseDatePicker>
                                </v-col>
                                <v-col cols="2" class="pb-2">
                                    <BaseDatePicker outlined v-model="proposedFrom" :label="$t('proposed_from')" start></BaseDatePicker>
                                </v-col>
                                <!-- Proposed To -->
                                <v-col cols="2" class="pb-2">
                                    <BaseDatePicker outlined v-model="proposedTo" :label="$t('proposed_to')" end></BaseDatePicker>
                                </v-col>
                                <v-col cols="3" class="pb-2">
                                    <BaseInput outlined :label="$t('acc_code_debit')" :placeholder="$t('doubleclick_to_get_data')" v-model="accCodeDebit" @dblClick="$refs.accountDialog.dialogIsShow = true, accCodeType = 'D'">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="$refs.accountDialog.dialogIsShow = true, accCodeType = 'D'">mdi-window-restore</v-icon>
                                                </template>
                                                <span>{{ $t('show_item') }}</span>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="accCodeDebitPK = '', accCodeDebit = '', accCodeType = null">mdi-eraser</v-icon>
                                                </template>
                                                <span>{{ $t('reset') }}</span>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                                <!-- Account Code Credit -->
                                <v-col cols="4" class="pb-2">
                                    <BaseInput outlined :label="$t('acc_code_credit')" :placeholder="$t('doubleclick_to_get_data')" v-model="accCodeCredit" @dblClick="$refs.accountDialog.dialogIsShow = true, accCodeType = 'C'">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="$refs.accountDialog.dialogIsShow = true, accCodeType = 'C'">mdi-window-restore</v-icon>
                                                </template>
                                                <span>{{ $t('show_item') }}</span>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="accCodeCreditPK = '', accCodeCredit = '', accCodeType = null">mdi-eraser</v-icon>
                                                </template>
                                                <span>{{ $t('reset') }}</span>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                            </v-row>
                            <v-row dense align="center" justify="space-between">
                                <!-- Direct Code -->
                                <v-col cols="3" class="pb-2">
                                    <BaseInput outlined :label="$t('direct_code')" :placeholder="$t('doubleclick_to_get_data')" v-model="directCode" @dblClick="openCodeDialog('direct')">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="openCodeDialog('direct')">mdi-window-restore</v-icon>
                                                </template>
                                                <span>{{ $t('get_code') }}</span>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="directCodePK = '', directCode = '', codeType = null">mdi-eraser</v-icon>
                                                </template>
                                                <span>{{ $t('reset') }}</span>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                    
                                </v-col>
                                <!-- Indirect Code -->
                                <v-col cols="3" class="pb-2">
                                    <BaseInput outlined :label="$t('indirect_code')" :placeholder="$t('doubleclick_to_get_data')" v-model="inDirectCode" @dblClick="openCodeDialog('indirect')">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="openCodeDialog('indirect')">mdi-window-restore</v-icon>
                                                </template>
                                                <span>{{ $t('get_code') }}</span>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="inDirectCodePK = '', inDirectCode = '', codeType = null">mdi-eraser</v-icon>
                                                </template>
                                                <span>{{ $t('reset') }}</span>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                                <!-- Voucher No/Seq -->
                                <v-col cols="3">
                                    <v-row align="center" justify="space-between" no-gutters>
                                        <v-col md="8">
                                            <BaseInput outlined :label="$t('voucher_no')" v-model="voucherNo"/>
                                            <!-- <v-text-field outlined clearable dense hide-details :label="$t('voucher_no')" v-model="voucherNo"></v-text-field> -->
                                        </v-col>
                                        <v-col md="4" class="pl-2">
                                            <BaseInput outlined :label="$t('seq')" v-model="seq"/>
                                            <!-- <v-text-field outlined clearable dense hide-details :label="$t('seq')" v-model="seq"></v-text-field> -->
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <!-- Buttons -->
                                <v-col cols="3" class="text-sm-right text-center">
                                     <div class="d-flex justify-end">  
                                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="search"  />
                                        <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="false" @onclick="save"/> 
                                        <BaseButton icon_type="process" :btn_text="$t('process')" :disabled="false"  @onclick="process"/>                                                                           
                                        <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="false"  @onclick="OnPrint"/> 
                                    </div>
                                </v-col>
                            </v-row>
                        </v-container>
                    </v-card>
                </v-col>
            </v-row>
            <!-- Tabs & Tab Contents -->
            <v-row no-gutters align="center" justify="start" class="mb-2">
                <v-col cols="12">
                    <!-- Tabs -->
                    <v-tabs background-color="#EEEEEE" class="mb-2" height="35" next-icon="mdi-arrow-right-bold-box-outline" prev-icon="mdi-arrow-left-bold-box-outline" :color="currentTheme" :show-arrows="$vuetify.breakpoint.mdAndDown" v-model="tab">
                        <v-tab>{{ $t('daily_entry_cf_inquiry') }}</v-tab>
                        <v-tab>{{ $t('cash_flow_amt_direct') }}</v-tab>
                        <v-tab>{{ $t('cash_flow_amt_indirect') }}</v-tab>
                        <v-tab>{{ $t('daily_entry_cf_accd') }}</v-tab>
                        <v-tab>{{ $t('daily_entry_cf_partner') }}</v-tab>
                    </v-tabs>
                    <!-- Tab Contents -->
                    <v-tabs-items v-model="tab" v-resize="onResize">
                        <v-tab-item transition="fade-transition" reverse-transition="fade-transition">
                            <DataGridView ref="deInquiryGrid" :header="deInquiryHeaders" sel_procedure="AC_SEL_6030080_DAILY_CF" select_mode="Single" :filter_paras="[
                      this.selectedCompany, 
                      this.seq, 
                      this.voucherNo, 
                      this.proposedFrom, 
                      this.proposedTo, 
                      this.accCodeDebitPK, 
                      this.accCodeCreditPK, 
                      this.status, 
                      this.directCodePK, 
                      this.inDirectCodePK, 
                      this.selectedDNDT,
                      this.lstBizPlace 
                    ]" upd_procedure="AC_UPD_6030080_DAILY_CF" :update_paras="[
                      'R_PK',
                      'H_PK',
                      'TAC_ABACCTCODE_PK_DR',
                      'TAC_ABACCTCODE_PK_CR',
                      'DRCR_ORD',
                      'CF_CODE',
                      'CF_ICODE',
                      'CF_INTERNAL',
                      'TR_AMT',
                      'TR_BOOKAMT'
                    ]" :is_allow_paste="false" :max_height="limitHeight" @cellDblClick="onCellDblClick" :filterRow="true" />
                            <!-- <DxDataGrid column-resizing-mode="widget" key-expr="R_PK" ref="deInquiryGrid"
                  :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" 
                  :columns="deInquiryHeaders" :data-source="dailyEntryInquiryList" :height="limitHeight" 
                  :loadPanel="{ enabled: isProcessing, text: $t('is_loading') }" :no-data-text="$t('no_data')" 
                  :onCellDblClick="onCellDblClick" :selection="{ mode: 'single' }" 
                  :show-borders="true" :show-column-lines="true" :show-row-lines="true" @row-updated="checkUpdatedItem">
                    <DxPaging :page-size="dailyEntryInquiryList.length" v-if="dailyEntryInquiryList.length < 500" />
                    <DxScrolling mode="infinite" v-else />
                    <DxKeyboardNavigation :edit-on-key-press="true" />
                    <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" />
                </DxDataGrid> -->
                        </v-tab-item>
                        <v-tab-item transition="fade-transition" reverse-transition="fade-transition">
                            <DataGridView ref="CashFlowAmtGrid" :header="cfDirectHeaders" sel_procedure="AC_SEL_6030080_CASHFLOW" select_mode="Single" :filter_paras="[
                      this.selectedCompany, 
                      this.proposedFrom, 
                      this.proposedTo, 
                      this.status, 
                      this.selectedLang, 
                      this.selectedDNDT,
                      this.lstBizPlace
                    ]" :is_allow_paste="false" :max_height="limitHeight" allowEditing: true :filterRow="true" />
                            <!-- <DxDataGrid column-resizing-mode="widget"
                  :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :columns="cfDirectHeaders" :data-source="cashFlowAmtDirectList" 
                  :height="limitHeight" :loadPanel="{ enabled: isProcessing, text: $t('is_loading') }" 
                  :no-data-text="$t('no_data')" :selection="{ mode: 'single' }" 
                  :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                    <DxPaging :page-size="cashFlowAmtDirectList.length" v-if="cashFlowAmtDirectList.length < 500" />
                    <DxScrolling mode="infinite" v-else />
                </DxDataGrid> -->
                        </v-tab-item>
                        <v-tab-item transition="fade-transition" reverse-transition="fade-transition">
                            <DataGridView ref="CashFlowIndirectGrid" :header="cfIndirectHeaders" sel_procedure="AC_SEL_6030080_CASHFLOW_I_D" select_mode="Single" :filter_paras="[
                      this.selectedCompany, 
                      this.proposedFrom, 
                      this.proposedTo, 
                      this.status, 
                      this.selectedLang, 
                      this.selectedDNDT,
                      this.lstBizPlace
                    ]" :is_allow_paste="false" :max_height="limitHeight" allowEditing: true :filterRow="true" />
                            <!-- <DxDataGrid column-resizing-mode="widget"
                  :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :columns="cfIndirectHeaders" :data-source="cashFlowAmtIndirectList" 
                  :height="limitHeight" :loadPanel="{ enabled: isProcessing, text: $t('is_loading') }" 
                  :no-data-text="$t('no_data')" :selection="{ mode: 'single' }" 
                  :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                    <DxPaging :page-size="cashFlowAmtIndirectList.length" v-if="cashFlowAmtIndirectList.length < 500" />
                    <DxScrolling mode="infinite" v-else />
                </DxDataGrid> -->
                        </v-tab-item>
                        <v-tab-item transition="fade-transition" reverse-transition="fade-transition">
                            <DataGridView ref="DailyEntryACCGrid" :header="deACCDHeaders" sel_procedure="AC_SEL_6030080_DAILY_CF_ACCD" select_mode="Single" :filter_paras="[
                       this.selectedCompany, 
                       this.seq,
                       this.voucherNo, 
                       this.proposedFrom, 
                       this.proposedTo, 
                       this.accCodeDebitPK, 
                       this.accCodeCreditPK, 
                       this.status, 
                       this.directCodePK, 
                       this.inDirectCodePK, 
                       this.selectedDNDT,
                       this.lstBizPlace 
                    ]" :is_allow_paste="false" :max_height="limitHeight" allowEditing: true :filterRow="true" />
                            <!-- <DxDataGrid column-resizing-mode="widget"
                  :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :columns="deACCDHeaders" :data-source="dailyEntryACCDList" 
                  :height="limitHeight" :loadPanel="{ enabled: isProcessing, text: $t('is_loading') }" 
                  :no-data-text="$t('no_data')" :selection="{ mode: 'single' }" 
                  :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                    <DxPaging :page-size="dailyEntryACCDList.length" v-if="dailyEntryACCDList.length < 500" />
                    <DxScrolling mode="infinite" v-else />
                </DxDataGrid> -->
                        </v-tab-item>
                        <v-tab-item transition="fade-transition" reverse-transition="fade-transition">
                            <DataGridView ref="DailyEntryPartnerGrid" :header="dePartnerHeaders" sel_procedure="AC_SEL_6030080_DAILY_CF_CUST" select_mode="Single" :filter_paras="[
                       this.selectedCompany, 
                       this.seq, 
                       this.voucherNo, 
                       this.proposedFrom, 
                       this.proposedTo, 
                       this.accCodeDebitPK, 
                       this.accCodeCreditPK, 
                       this.status, 
                       this.directCodePK, 
                       this.inDirectCodePK, 
                       this.selectedDNDT,
                       this.lstBizPlace 
                    ]" :is_allow_paste="false" :max_height="limitHeight" allowEditing: true :filterRow="true" />
                            <!-- <DxDataGrid column-resizing-mode="widget"
                  :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :columns="dePartnerHeaders" :data-source="dailyEntryPartnerList" 
                  :height="limitHeight" :loadPanel="{ enabled: isProcessing, text: $t('is_loading') }" 
                  :no-data-text="$t('no_data')" :selection="{ mode: 'single' }" 
                  :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                    <DxPaging :page-size="dailyEntryPartnerList.length" v-if="dailyEntryPartnerList.length < 500" />
                    <DxScrolling mode="infinite" v-else />
                </DxDataGrid> -->
                        </v-tab-item>
                    </v-tabs-items>
                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccount" :acc_type="sel_SumPos"></account-dialog>
    <dynamic-dialog ref="directIndirectCodeDialog" :autoSearch="true" :dialogTitle="dialogTitle" :codeLabel="$t('code')" :nameLabel="$t('name')" :procedure="'AC_SEL_DIRECT_INDIRECT_CODE'" :moreParas="moreParas" @returnData="handleReturnedCode"></dynamic-dialog>
</v-container>
</template>

<script>
import AlertDialog from '@/components/dialog/AlertDialog'
export default {
    layout: 'default',
    middleware: 'user',

    components: {
        DatePicker: () => import("@/components/control/DatePicker"),
        AccountDialog: () => import("@/components/dialog/AccountDialog"),
        DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
        AlertDialog
    },

    data: () => ({
        companyList: [],
        selectedCompany: null,
        voucherNo: '',
        seq: '',
        languageList: [],
        selectedLang: 'VIE',
        status: '2',
        txtChk_All:'N',
        proposedFrom: '',
        proposedTo: '',
        dndtList: [],
        selectedDNDT: '',
        accCodeDebitPK: '',
        accCodeDebit: '',
        accCodeCreditPK: '',
        accCodeCredit: '',
        accCodeType: null,

        directCodePK: '',
        directCode: '',
        inDirectCodePK: '',
        inDirectCode: '',
        dialogTitle: '',

        codeType: null,
        moreParas: [],

        reportTypeList: [],
        selectedReportType: '',

        tab: 0,
        dailyEntryInquiryList: [],
        cashFlowAmtDirectList: [],
        cashFlowAmtIndirectList: [],
        dailyEntryACCDList: [],
        dailyEntryPartnerList: [],

        forEditing: false,
        selectedItemPK: null,
        itemClickRow: "",
        month: "",
        dateType: "month",
        bizPlaceList: [],
        lstBizPlace: "",
        sel_SumPos: "%"
    }),
    watch: {
        month(val) {
            if (val) {
                this.proposedFrom = val + "01";
                this.proposedTo = val + this._maxDateOfMonth(val);
            }
        },
    },
    created() {
        this.getListCodes()
    },

    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            if (this.$vuetify.breakpoint.lgAndUp) {
                return this.windowHeight - 330
            }
            return this.windowHeight - 500
        },
        statusList() {
            return [{
                    VALUE: '2',
                    TEXT: this.$t('confirmed')
                },
                {
                    VALUE: '6',
                    TEXT: this.$t('confirmed_budget')
                },
            ]
        },
        deInquiryHeaders() {
            const self = this
            return [{
                    dataField: "STT",
                    caption: this.$t('stt'),
                    allowEditing: false
                },
                {
                    dataField: "H_PK",
                    caption: this.$t('seq'),
                    allowEditing: false
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t('tr_date'),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                    allowEditing: false
                },
                {
                    dataField: "VOUCHERNO",
                    caption: this.$t('voucher_no'),
                    allowEditing: false
                },
                {
                    caption: this.$t('acc_code'),
                    alignment: 'center',
                    columns: [{
                            dataField: "ACDR",
                            caption: this.$t('debit'),
                            allowEditing: false
                        },
                        {
                            dataField: "ACCR",
                            caption: this.$t('credit'),
                            allowEditing: false
                        }
                    ]
                },
                {
                    dataField: "CF_CODE",
                    caption: this.$t('cf_code')
                },
                {
                    caption: this.$t('cf_code'),
                    alignment: 'center',
                    columns: [{
                            dataField: "CF_ICODE",
                            caption: this.$t('indirect')
                        },
                        {
                            dataField: "CF_INTERNAL",
                            caption: this.$t('internal')
                        }
                    ]
                },
                {
                    caption: this.$t('amount'),
                    alignment: 'center',
                    columns: [{
                            dataField: "TR_AMT",
                            caption: this.$t('trans'),
                            allowEditing: false,
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, 2)}`
                            }
                        },
                        {
                            dataField: "TR_BOOKAMT",
                            caption: this.$t('books'),
                            allowEditing: false,
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, 2)}`
                            }
                        }
                    ]
                },
                {
                    caption: this.$t('description'),
                    alignment: 'center',
                    columns: [{
                            dataField: "REMARK",
                            caption: this.$t('local'),
                            allowEditing: false
                        },
                        {
                            dataField: "REMARK2",
                            caption: this.$t('foreign'),
                            allowEditing: false
                        }
                    ]
                }
            ]
        },
        cfDirectHeaders() {
            return [{
                    dataField: "STT",
                    caption: this.$t('stt'),
                    width: 100,
                    allowEditing: false
                },
                {
                    dataField: "CODE",
                    caption: this.$t('code'),
                    width: 100,
                    allowEditing: false
                },
                {
                    dataField: "NAME",
                    caption: this.$t('name'),
                    allowEditing: false
                },
                {
                    dataField: "TOTAL_BOOKAMT",
                    caption: this.$t('amount'),
                    width: 100,
                    allowEditing: false
                }
            ]
        },
        cfIndirectHeaders() {
            return [{
                    dataField: "STT",
                    caption: this.$t('stt'),
                    width: 100,
                    allowEditing: false
                },
                {
                    dataField: "CODE",
                    caption: this.$t('code'),
                    width: 100,
                    allowEditing: false
                },
                {
                    dataField: "NAME",
                    caption: this.$t('name'),
                    allowEditing: false
                },
                {
                    dataField: "TOTAL_BOOKAMT",
                    caption: this.$t('amount'),
                    width: 100,
                    allowEditing: false
                }
            ]
        },
        deACCDHeaders() {
            return [{
                    dataField: "CF_CODE",
                    caption: this.$t('direct_code'),
                    allowEditing: false
                },
                {
                    dataField: "CF_ICODE",
                    caption: this.$t('indirect_code'),
                    allowEditing: false
                },
                {
                    dataField: "ACDR",
                    caption: this.$t('debit_code'),
                    allowEditing: false
                },
                {
                    dataField: "TAC_ABACCTCODE_PK_DR",
                    caption: this.$t('debit_code'),
                    allowEditing: false
                },
                {
                    dataField: "ACCR",
                    caption: this.$t('credit_code'),
                    allowEditing: false
                },
                {
                    dataField: "TAC_ABACCTCODE_PK_CR",
                    caption: this.$t('credit_code'),
                    allowEditing: false
                },
                {
                    dataField: "TR_BOOKAMT",
                    caption: this.$t('amount'),
                    cssClass: "cell-align-right",
                    allowEditing: false
                }
            ]
        },
        dePartnerHeaders() {
            return [{
                    dataField: "CF_CODE",
                    caption: this.$t('direct_code'),
                    allowEditing: false
                },
                {
                    dataField: "CF_ICODE",
                    caption: this.$t('indirect_code'),
                    allowEditing: false
                },
                {
                    dataField: "DEBIT_CD",
                    caption: this.$t('debit_code'),
                    allowEditing: false
                },
                {
                    dataField: "CREDIT_CD",
                    caption: this.$t('credit_code'),
                    allowEditing: false
                },
                {
                    dataField: "BUSPARTNER_ID",
                    caption: this.$t('partner_id'),
                    allowEditing: false
                },
                {
                    dataField: "BUSPARTNER_NM",
                    caption: this.$t('partner_name'),
                    allowEditing: false
                },
                {
                    dataField: "TR_BOOKAMT",
                    caption: this.$t('amount'),
                    cssClass: "cell-align-right",
                    allowEditing: false
                }
            ]
        }
    },

    methods: {
        async getListCodes() {
            const dso_company_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_COMPANY',
                para: [this.user.PK]
            }
            this.companyList = await this._dsoCall(dso_company_list, 'select', false)
            this.selectedCompany = this.companyList[0].PK
            this.languageList = await this._getCommonCode('COAB0070')
            this.selectedLang = this._language;
            this.dndtList = await this._getCommonCode('EACAB058')
            if (this.dndtList.length) {
                this.selectedDNDT = this.dndtList[0].CODE
            }
            this.reportTypeList = await this._getCommonCode('EACBK043')
            if (this.reportTypeList.length) {
                this.selectedReportType = this.reportTypeList[0].CODE
            }
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
        },
        async onChangeCompany() {
            this.bizPlaceList = [];
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_v2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
            //this.search();
        },
        async search() {
            if (this.tab === 0) {
                this.$refs.deInquiryGrid.loadData();
                // const params_de_inquiry = this._formatNullValuesToEmpty([ this.selectedCompany, this.seq, this.voucherNo, this.proposedFrom, this.proposedTo, this.accCodeDebitPK, this.accCodeCreditPK, this.status, this.directCodePK, this.inDirectCodePK, this.selectedDNDT ])
                // const dso_de_inquiry = { type: 'grid', selpro: 'AC_SEL_6030080_DAILY_CF', para: params_de_inquiry }
                // const result_de_inquiry = await this._dsoCall(dso_de_inquiry, 'select', false)
                // this.dailyEntryInquiryList = result_de_inquiry ? result_de_inquiry : []
            } else if (this.tab === 1) {
                this.$refs.CashFlowAmtGrid.loadData();
                // const params_cf_direct = this._formatNullValuesToEmpty([ this.selectedCompany, this.proposedFrom, this.proposedTo, this.status, this.selectedLang, this.selectedDNDT ])
                // const dso_cf_direct = { type: 'grid', selpro: 'AC_SEL_6030080_CASHFLOW', para: params_cf_direct }
                // const result_cf_direct = await this._dsoCall(dso_cf_direct, 'select', false)
                // this.cashFlowAmtDirectList = result_cf_direct ? result_cf_direct : []
            } else if (this.tab === 2) {
                this.$refs.CashFlowIndirectGrid.loadData();
                // const params_cf_indirect = this._formatNullValuesToEmpty([ this.selectedCompany, this.proposedFrom, this.proposedTo, this.status, this.selectedLang, this.selectedDNDT ])
                // const dso_cf_indirect = { type: 'grid', selpro: 'AC_SEL_6030080_CASHFLOW_I_D', para: params_cf_indirect }
                // const result_cf_indirect = await this._dsoCall(dso_cf_indirect, 'select', false)
                // this.cashFlowAmtIndirectList = result_cf_indirect ? result_cf_indirect : []
            } else if (this.tab === 3) {
                this.$refs.DailyEntryACCGrid.loadData();
                // const params_daily_cf_accd = this._formatNullValuesToEmpty([ this.selectedCompany, this.seq, this.voucherNo, this.proposedFrom, this.proposedTo, this.accCodeDebitPK, this.accCodeCreditPK, this.status, this.directCodePK, this.inDirectCodePK, this.selectedDNDT ])
                // const dso_daily_cf_accd = { type: "grid", selpro: "AC_SEL_6030080_DAILY_CF_ACCD", para: params_daily_cf_accd }
                // const result_daily_cf_accd = await this._dsoCall(dso_daily_cf_accd, 'select', false)
                // this.dailyEntryACCDList = result_daily_cf_accd ? result_daily_cf_accd : []
            } else {
                this.$refs.DailyEntryPartnerGrid.loadData();
                // const params_daily_cf_partner = this._formatNullValuesToEmpty([ this.selectedCompany, this.seq, this.voucherNo, this.proposedFrom, this.proposedTo, this.accCodeDebitPK, this.accCodeCreditPK, this.status, this.directCodePK, this.inDirectCodePK, this.selectedDNDT ])
                // const dso_daily_cf_partner = { type: "grid", selpro: "AC_SEL_6030080_DAILY_CF_CUST", para: params_daily_cf_partner }
                // const result_daily_cf_partner = await this._dsoCall(dso_daily_cf_partner, 'select', false)
                // this.dailyEntryPartnerList = result_daily_cf_partner ? result_daily_cf_partner : []
            }
        },

        onCellDblClick(row) {
            this.forEditing = true
            console.log(row);
            this.itemClickRow = row;
            // this.selectedItemPK = key
            this.selectedItemPK = row.data.R_PK;
            if (row.rowType === "data") {
                if (row.column.dataField === "CF_CODE") {
                    this.openCodeDialog('direct')
                }
                if (row.column.dataField === "CF_ICODE") {
                    this.openCodeDialog('indirect')
                }
            }
        },

        checkUpdatedItem(e) {
            if (!e.cancel) {
                if (e.data._rowstatus !== "i") {
                    e.data._rowstatus = 'u'
                }
            }
        },

        save() {
            if (this.tab === 0) {
                this.$refs.deInquiryGrid.saveData();
                // this.$refs.deInquiryGrid.instance.saveEditData().then(async () => {
                //   const dataIsModified = this.dailyEntryInquiryList.some(x => x._rowstatus !== "")
                //   if(dataIsModified) {
                //     const dso = {
                //       type: "grid",
                //       selpro: "AC_SEL_6030080_DAILY_CF",
                //       updpro: "AC_UPD_6030080_DAILY_CF",
                //       para: this._formatNullValuesToEmpty([ this.selectedCompany, this.seq, this.voucherNo, this.proposedFrom, this.proposedTo, this.accCodeDebitPK, this.accCodeCreditPK, this.status, this.directCodePK, this.inDirectCodePK, this.selectedDNDT ]),
                //       elname: [ '_rowstatus', 'R_PK', 'H_PK', 'TAC_ABACCTCODE_PK_DR', 'TAC_ABACCTCODE_PK_CR', 'DRCR_ORD', 'CF_CODE', 'CF_ICODE', 'CF_INTERNAL', 'TR_AMT', 'TR_BOOKAMT' ],
                //       data: this.dailyEntryInquiryList
                //     }
                //     const result = await this._dsoCall(dso, 'update', true)
                //     if(result) {
                //       this.dailyEntryInquiryList = result
                //     }
                //     this.$refs.deInquiryGrid.instance.clearSelection()
                //   }
                // })
            }
        },

        handleReturnedAccount(data) {
            if (this.accCodeType === "D") {
                this.accCodeDebitPK = data.PK
                this.accCodeDebit = `${data.AC_CD} - ${data.AC_NM}`
            } else {
                this.accCodeCreditPK = data.PK
                this.accCodeCredit = `${data.AC_CD} - ${data.AC_NM}`
            }
        },

        openCodeDialog(type) {
            this.$refs.directIndirectCodeDialog.dialogIsShow = true
            this.codeType = type
            if (type === 'direct') {
                this.dialogTitle = this.$t('direct_code')
                this.moreParas = ['EACAB022']
            } else {
                this.dialogTitle = this.$t('indirect_code')
                this.moreParas = ['EACAB026']
            }
        },

        handleReturnedCode(data) {
            if (!this.forEditing) {
                if (this.codeType === 'direct') {
                    this.directCodePK = data.CODE
                    this.directCode = `${data.CODE} - ${data.NAME}`
                } else {
                    this.inDirectCodePK = data.CODE
                    this.inDirectCode = `${data.CODE} - ${data.NAME}`
                }
            } else {
                var rowIndex = this.itemClickRow.rowIndex;
                //alert(3);
                //const rowIndex = this.dailyEntryInquiryList.findIndex(x => x.R_PK === this.selectedItemPK)
                //let rowIndex = this.$refs.deInquiryGrid.getDataSource().map((x) => x.R_PK == this.selectedItemPK);
                //console.log(data);
                //console.log(this.itemClickRow);
                // if(rowIndex > -1) {
                //   if(!this.itemClickRow.data._rowstatus) {
                //     this.itemClickRow.data._rowstatus = "u"
                //   }
                if (this.codeType === 'direct') {
                    //console.log(this.itemClickRow);
                    //debugger
                    this.$refs.deInquiryGrid.getDataSource()[rowIndex].CF_CODE = data.CODE;
                    this.$refs.deInquiryGrid.getDataSource()[rowIndex]._rowstatus = "u";
                    //   this.dailyEntryInquiryList[rowIndex].CF_CODE = data.CODE
                    //    this.$refs.deInquiryGrid.setCellValue(
                    //   "CF_CODE",
                    //   data.CODE,
                    //   this.itemClickRow.data.R_PK
                    // );

                } else {
                    //alert(4);
                    this.$refs.deInquiryGrid.getDataSource()[rowIndex].CF_ICODE = data.CODE;
                    this.$refs.deInquiryGrid.getDataSource()[rowIndex]._rowstatus = "u";
                    //this.dailyEntryInquiryList[rowIndex].CF_ICODE = data.CODE
                }
                this.forEditing = false
            }
            // }
        },

        async process() {
            try {
                const params = this._formatNullValuesToEmpty([this.selectedCompany, this.proposedFrom, this.proposedTo, this.status])
                const res = await this._callProcedure("AC_PRO_6030080_DAILY_CF", params)
                if (res && res.length > 0) {
                    if (res[0].ERRCODE) {
                        if (res[0].ERRMSG) {
                            this.showNotification("danger", this.$t("process_fail"), `${this.$t(res[0].ERRCODE)} [${res[0].ERRMSG}]`, 10000)
                        } else {
                            this.showNotification("danger", this.$t("process_fail"), this.$t(res[0].ERRCODE), 10000)
                        }
                    } else {
                        this.showNotification("success", this.$t(res[0].STATUS), "")
                    }
                } else {
                    this.showNotification("danger", this.$t("process_fail"), "", 10000)
                }
            } catch (e) {
                this.showNotification("danger", this.$t("error_occurs"), e.message, 10000)
            }
        },
        async OnPrint() {
            var report_info = this.reportTypeList.find(x => x.CODE == this.selectedReportType);
            var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK043";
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
                P_COMP_ADD: company_info.ADDR1,
                P_COMPANY: this.selectedCompany,
                P_FR_DATE: this.proposedFrom,
                P_FR_TO: this.proposedTo,
                P_VOUCHER_NO: this.voucherNo,
                P_SEQ: this.seq,
                P_STATUS: this.status,
                P_ACC_DR_PK: this.accCodeDebitPK,
                P_ACC_CR_PK: this.accCodeCreditPK,
                P_DIRECTCODE_PK: this.directCodePK,
                P_InDIRECTCODE_PK: this.inDirectCodePK,
                P_LANG: this.selectedLang
            }];
            var file_nm = report_info.VAL1 + "_" + report_info.NAME + "_" + this.user.USER_ID + ".xlsx";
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
    }
}
</script>
