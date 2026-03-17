<template>
<v-container fluid class="px-0 pb-0" v-resize="onResize">
    <v-row dense align="start" justify="space-between">
        <!-- Left Side -->
        <v-col lg="4" cols="12">
            <v-card outlined tile>
                <v-container fluid class="pb-1">
                    <!-- Search Bar -->
                    <v-row dense align="center" justify="space-between" id="leftSearchPanel">
                        <v-col cols="6" class="pb-2">
                            <BaseSelect :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-value="PK" item-text="TEXT" @change="getTransGroupList" />
                            <!-- <v-select clearable dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="selectedCompany" @change="getTransGroupList"></v-select> -->
                        </v-col>
                        <v-col cols="6" class="pb-2">
                            <BaseSelect :label="$t('trans_group')" v-model="selectedTransGroup" :lstData="transGroupList" item-value="CODE" item-text="NAME" @change="search" />
                            <!-- <v-select clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('trans_group')" :items="transGroupList" v-model="selectedTransGroup" @change="search"></v-select> -->
                        </v-col>
                        <v-row>
                            <v-col cols="9" class="pr-2">
                                <BaseInput :label="$t('trans_code_name')" v-model="inputTransCodeName" @keyPressEnter="search" />
                            </v-col>
                            <v-col cols="3" class="pr-5 text-right">
                                <div class="d-flex justify-end">
                                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="search" :disabled="isProcessing" />
                                </div>
                            </v-col>
                        </v-row>
                        <!-- <v-col lg="12" cols="12">
                            <v-text-field clearable dense hide-details append-icon="mdi-magnify" :label="$t('trans_code_name')" v-model="inputTransCodeName" @click:append="search" @keypress.enter="search"></v-text-field>
                        </v-col> -->
                    </v-row>
                    <!-- Data Table -->
                    <v-row dense align="center" justify="space-between">
                        <v-col cols="12">
                            
                            <DxDataGrid column-resizing-mode="widget" key-expr="PK" ref="dataGridLeft"
                            :allow-column-resizing="true" 
                            :column-auto-width="true" 
                            :columns="leftHeaders" 
                            :data-source="dataListLeft" 
                            :height="limitHeightLeft" 
                            :no-data-text="$t('no_data')" 
                            :onRowClick="onGridLeftClick" 
                            :selection="{ mode: 'single' }" 
                            :show-borders="true" 
                            :show-column-lines="true" 
                            :show-row-lines="true">
                                <DxPaging :page-size="dataListLeft.length" v-if="dataListLeft.length < 500" />
                                <DxScrolling mode="infinite" v-else />
                            </DxDataGrid>
                        </v-col>
                    </v-row>
                </v-container>
            </v-card>
        </v-col>
        <!-- Right Side -->
        <v-col lg="8" cols="12">
            <v-card outlined tile >
                <v-form lazy-validation ref="masterForm" v-model="formIsValid">
                    <v-container fluid class="py-0">
                        <!-- Master -->
                        <v-row dense align="center" justify="space-between" id="rightMasterContainer">
                            <!-- Buttons -->
                            <v-col cols="12" class="text-right">
                                <div class="d-flex justify-end">
                                    <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButtonMst('initMaster')" :disabled="isProcessing" />
                                    <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButtonMst('saveMaster')" :disabled="isProcessing" />
                                    <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButtonMst('deteleMaster')" :disabled="isProcessing" />
                                </div>
                                <!-- Add -->
                                <!-- <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-btn icon tile color="success" v-on="on" :disabled="isProcessing" @click="initMaster">
                                            <v-icon>mdi-plus-thick</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>{{ $t("add") }}</span>
                                </v-tooltip> -->
                                <!-- Save -->
                                <!-- <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-btn icon tile :color="currentTheme" v-on="on" :disabled="isProcessing" @click="saveMaster">
                                            <v-icon>mdi-content-save</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>{{ $t("save") }}</span>
                                </v-tooltip> -->
                                <!-- Delete -->
                                <!-- <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-btn icon tile color="error" v-on="on" :disabled="isProcessing || masterData._rowstatus === 'i' || masterData._rowstatus === 'u'" @click="$refs.confirm_dialog.showConfirm(this.$t('do_you_want_to_delete'),'warning');">
                                            <v-icon>mdi-delete</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>{{ $t("delete") }}</span>
                                </v-tooltip> -->
                            </v-col>
                            <!-- Trans Group -->
                            <v-col lg="6" sm="6" cols="12" class="pb-1">
                                <v-select clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('trans_group')" :items="transGroupList" v-model="selectedTransGroup" @change="search"></v-select>
                            </v-col>
                            <!-- Trans Code -->
                            <v-col lg="4" sm="4" cols="12" class="pb-1 d-flex align-center justify-space-between">
                                <v-text-field dense hide-details disabled class="mr-2" :label="$t('trans_code')" v-model="masterData.TR_GRP"></v-text-field>
                                <v-text-field dense hide-details ref="transCodeInput" :clearable="isNotAuto" :disabled="!isNotAuto" :label="$t('trans_code')" :rules="isNotAuto ? validationRule.require : []" :validate-on-blur="isNotAuto" v-model="masterData.TR_TYPE"></v-text-field>
                            </v-col>
                            <!-- Order -->
                            <v-col lg="2" sm="2" cols="12" class="pb-1">
                                <v-text-field clearable dense hide-details :label="$t('order')" v-model="order"></v-text-field>
                            </v-col>
                            <!-- Trans Name -->
                            <v-col lg="4" sm="4" cols="12" class="pb-1">
                                <v-text-field clearable dense hide-details validate-on-blur background-color="yellow lighten-3" ref="transNameInput" :label="$t('trans_name')" :rules="validationRule.require" v-model="masterData.TR_TPNM"></v-text-field>
                            </v-col>
                            <!-- Trans Name (LC) -->
                            <v-col lg="4" sm="4" cols="12" class="pb-1">
                                <v-text-field clearable dense hide-details :label="$t('trans_lname')" v-model="masterData.TR_TPLNM"></v-text-field>
                            </v-col>
                            <!-- Trans Name (KOR) -->
                            <v-col lg="4" sm="4" cols="12" class="pb-1">
                                <v-text-field clearable dense hide-details :label="$t('trans_kname')" v-model="masterData.TR_TPKNM"></v-text-field>
                            </v-col>
                            <!-- Slip Description -->
                            <v-col lg="4" sm="4" cols="12" class="pb-1">
                                <v-text-field clearable dense hide-details :label="$t('description')" v-model="masterData.SLIPREMARKENG"></v-text-field>
                            </v-col>
                            <!-- Slip Description (LC) -->
                            <v-col lg="4" sm="4" cols="12" class="pb-1">
                                <v-text-field clearable dense hide-details :label="$t('description_local')" v-model="masterData.SLIPREMARKLOCAL"></v-text-field>
                            </v-col>
                            <!-- Slip Description (KOR) -->
                            <v-col lg="4" sm="4" cols="12" class="pb-1">
                                <v-text-field clearable dense hide-details :label="$t('description_korea')" v-model="masterData.SLIPREMARKKOR"></v-text-field>
                            </v-col>
                            <!-- Voucher Event -->
                            <v-col lg="6" sm="6" cols="12" class="pb-1">
                                <v-select clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('voucher_event')" :items="voucherEventList" v-model="masterData.TR_EVENT"></v-select>
                            </v-col>
                            <!-- Voucher Type -->
                            <v-col lg="6" sm="6" cols="12" class="pb-1">
                                <v-select clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('voucher_type')" :items="voucherTypeList" v-model="masterData.VOUCHER_TYPE"></v-select>
                            </v-col>
                            <!-- Sys YN - Auto YN - Active -->
                            <v-col cols="12" class="d-flex flex-wrap align-center justify-space-between pb-1">
                                <v-radio-group dense hide-details row class="ma-0 pt-0 pr-auto" :label="`${$t('sys_yn')}:`" v-model="masterData.SYS_YN">
                                    <v-radio :label="$t('yes')" value="Y"></v-radio>
                                    <v-radio :label="$t('no')" value="N"></v-radio>
                                </v-radio-group>
                                <v-radio-group dense hide-details row class="ma-0 pt-0 pr-auto" :label="`${$t('auto_yn')}:`" v-model="masterData.AUTO_YN">
                                    <v-radio :label="$t('yes')" value="Y"></v-radio>
                                    <v-radio :label="$t('no')" value="N"></v-radio>
                                </v-radio-group>
                                <v-radio-group dense hide-details row class="ma-0 pt-0 pr-auto" :label="`${$t('active')}:`" v-model="masterData.USE_YN">
                                    <v-radio :label="$t('yes')" value="Y"></v-radio>
                                    <v-radio :label="$t('no')" value="N"></v-radio>
                                </v-radio-group>
                            </v-col>
                        </v-row>
                        <!-- Tables -->
                        <v-row no-gutters align="center" justify="space-between" >
                            <v-card outlined tile :min-height="limitHeightRight*2+130" :max-height="limitHeightRight*2+130" style="overflow-y: scroll;">
                                <v-container fluid class="pa-0" >
                                    <!-- Debit & Credit -->
                                    <v-row no-gutters align="center" justify="space-between">
                                        <!-- Debit -->
                                        <v-col lg="6" cols="12">
                                            <!-- Label & Buttons -->
                                            <div class="d-flex align-center justify-space-between">
                                                <!-- Label -->
                                                <v-chip label small class="my-2 pr-auto" text-color="white" :color="currentTheme">
                                                    <v-icon left small>mdi-currency-eth</v-icon> {{ $t('debit') }}
                                                </v-chip>
                                                <!-- Buttons -->
                                                <div>
                                                    <!-- Add -->
                                                    <v-tooltip bottom>
                                                        <template v-slot:activator="{ on }">
                                                            <v-btn icon tile color="success" v-on="on" :disabled="isProcessing" @click="addNew('debit')">
                                                                <v-icon>mdi-plus-thick</v-icon>
                                                            </v-btn>
                                                        </template>
                                                        <span>{{ $t("add") }}</span>
                                                    </v-tooltip>
                                                    <!-- Delete -->
                                                    <v-tooltip bottom>
                                                        <template v-slot:activator="{ on }">
                                                            <v-btn icon tile color="error" v-on="on" :disabled="isProcessing" @click="markDelete('debit')">
                                                                <v-icon>mdi-delete</v-icon>
                                                            </v-btn>
                                                        </template>
                                                        <span>{{ $t("delete") }}</span>
                                                    </v-tooltip>
                                                </div>
                                            </div>
                                            <!-- Table -->
                                            <DxDataGrid column-resizing-mode="widget" key-expr="PK" ref="debitGrid" :allow-column-resizing="true" :column-auto-width="true" :columns="debitCreditHeaders" :data-source="debitList" :height="dcGridHeight" :editing="{ mode: 'cell', startEditAction: 'dblClick', allowUpdating: true }" :keyboard-navigation="{ editOnKeyPress: true }" :no-data-text="$t('no_data')" :onCellDblClick="onCellDblClickDebit" :onSelectionChanged="onSelectionChangedDebit" :selection="{ mode: 'multiple', showCheckBoxesMode: 'none' }" :show-borders="true" :show-column-lines="true" :show-row-lines="true" @row-updated="checkUpdatedItem">
                                                <DxPaging :page-size="debitList.length" v-if="debitList.length < 500" />
                                                <DxScrolling mode="infinite" v-else />

                                                <template #active-template="{ data }">
                                                    <input class="mx-2" type="checkbox" :checked="data.value === -1 ? true : false" @change="valueChanged($event.target.checked, 'debit', data.column.dataField, data.data.PK)">
                                                </template>
                                            </DxDataGrid>
                                        </v-col>
                                        <!-- Credit -->
                                        <v-col lg="6" cols="12" class="pl-1">
                                            <!-- Label & Buttons -->
                                            <div class="d-flex align-center justify-space-between">
                                                <!-- Label -->
                                                <v-chip label small class="my-2 pr-auto" text-color="white" :color="currentTheme">
                                                    <v-icon left small>mdi-currency-eth</v-icon> {{ $t('credit') }}
                                                </v-chip>
                                                <!-- Buttons -->
                                                <div>
                                                    <!-- Add -->
                                                    <v-tooltip bottom>
                                                        <template v-slot:activator="{ on }">
                                                            <v-btn icon tile color="success" v-on="on" :disabled="isProcessing" @click="addNew('credit')">
                                                                <v-icon>mdi-plus-thick</v-icon>
                                                            </v-btn>
                                                        </template>
                                                        <span>{{ $t("add") }}</span>
                                                    </v-tooltip>
                                                    <!-- Delete -->
                                                    <v-tooltip bottom>
                                                        <template v-slot:activator="{ on }">
                                                            <v-btn icon tile color="error" v-on="on" :disabled="isProcessing" @click="markDelete('credit')">
                                                                <v-icon>mdi-delete</v-icon>
                                                            </v-btn>
                                                        </template>
                                                        <span>{{ $t("delete") }}</span>
                                                    </v-tooltip>
                                                </div>
                                            </div>
                                            <!-- Table -->
                                            <DxDataGrid column-resizing-mode="widget" key-expr="PK" ref="creditGrid" :allow-column-resizing="true" :column-auto-width="true" :columns="debitCreditHeaders" :data-source="creditList" :height="dcGridHeight" :editing="{ mode: 'cell', startEditAction: 'dblClick', allowUpdating: true }" :keyboard-navigation="{ editOnKeyPress: true }" :no-data-text="$t('no_data')" :onCellDblClick="onCellDblClickCredit" :onSelectionChanged="onSelectionChangedCredit" :selection="{ mode: 'multiple', showCheckBoxesMode: 'none' }" :show-borders="true" :show-column-lines="true" :show-row-lines="true" @row-updated="checkUpdatedItem">
                                                <DxPaging :page-size="creditList.length" v-if="creditList.length < 500" />
                                                <DxScrolling mode="infinite" v-else />

                                                <template #active-template="{ data }">
                                                    <input class="mx-2" type="checkbox" :checked="data.value === -1 ? true : false" @change="valueChanged($event.target.checked, 'credit', data.column.dataField, data.data.PK)">
                                                </template>
                                            </DxDataGrid>
                                        </v-col>
                                    </v-row>
                                    <!-- Debit All & Credit All -->
                                    <v-row no-gutters align="center" justify="space-between">
                                        <!-- Debit All -->
                                        <v-col lg="6" cols="12">
                                            <!-- Text Field -->
                                            <v-text-field clearable dense hide-details class="py-2" :label="$t('acc_code')" v-model="accCodeDebit" @keypress.enter="getDebitAllList"></v-text-field>
                                            <!-- Table -->
                                            <DxDataGrid column-resizing-mode="widget" ref="debitAllGrid" :allow-column-resizing="true" :column-auto-width="true" :columns="debitCreditAllHeaders" :data-source="debitAllList" :height="dcGridHeight" :no-data-text="$t('no_data')" :selection="{ mode: 'single' }" :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                                                <DxPaging :page-size="debitAllList.length" v-if="debitAllList.length < 500" />
                                                <DxScrolling mode="infinite" v-else />
                                            </DxDataGrid>
                                        </v-col>
                                        <!-- Credit All -->
                                        <v-col lg="6" cols="12" class="pl-1">
                                            <!-- Text Field -->
                                            <v-text-field clearable dense hide-details class="py-2" :label="$t('acc_code')" v-model="accCodeCredit" @keypress.enter="getCreditAllList"></v-text-field>
                                            <!-- Table -->
                                            <DxDataGrid column-resizing-mode="widget" ref="creditAllGrid" :allow-column-resizing="true" :column-auto-width="true" :columns="debitCreditAllHeaders" :data-source="creditAllList" :height="dcGridHeight" :no-data-text="$t('no_data')" :selection="{ mode: 'single' }" :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                                                <DxPaging :page-size="creditAllList.length" v-if="creditAllList.length < 500" />
                                                <DxScrolling mode="infinite" v-else />
                                            </DxDataGrid>
                                        </v-col>
                                    </v-row>
                                    <!-- Explain Textareas -->
                                    <v-row dense align="center" justify="space-between" class="mt-2">
                                        <v-col cols="12" class="d-flex flex-column">
                                            <v-textarea clearable dense hide-details class="my-2" rows="2" :label="$t('explain_eng')" v-model="masterData.EXPLAIN_ENG"></v-textarea>
                                            <v-textarea clearable dense hide-details class="my-2" rows="2" :label="$t('explain_local')" v-model="masterData.EXPLAIN_LOCAL"></v-textarea>
                                            <v-textarea clearable dense hide-details class="my-2" rows="2" :label="$t('explain_kor')" v-model="masterData.EXPLAIN_KOR"></v-textarea>
                                        </v-col>
                                    </v-row>
                                </v-container>
                            </v-card>
                        </v-row>
                    </v-container>
                </v-form>
            </v-card>
        </v-col>
    </v-row>

    <account-group-code-dialog ref="accGroupCodeDialog" :companyPK="selectedCompany" :transGroupCode="selectedTransGroup" :trType="listLeftKey" :dcType="gridType" @returnData="handleReturnedAGC" />
    <action-confirm :action="'DELETE'" v-if="confirmDeleteMaster" @onCloseDialog="confirmDeleteMaster = false" @onConfirm="deleteMaster" />
    <confirm-dialog ref="confirm_dialog" @onConfirm="deleteMaster"></confirm-dialog>
</v-container>
</template>

<script>
import confirmDialog from "@/components/dialog/ConfirmDialog";
export default {
    layout: "default",
    middleware: "user",

    components: {
        AccountGroupCodeDialog: () => import("@/components/dialog/AccountGroupCodeDialog"),
        ActionConfirm: () => import("@/components/dialog/ActionConfirmDialog"),
        confirmDialog
    },

    data: () => ({
        companyList: [],
        selectedCompany: "",
        transGroupList: [],
        selectedTransGroup: "",
        inputTransCodeName: "",
        dataListLeft: [],
        listLeftKey: '',

        formIsValid: undefined,
        order: 1,
        voucherEventList: [],
        voucherTypeList: [],

        elName: [],
        masterData: {},

        debitList: [],
        creditList: [],
        accCodeDebit: '', // input search
        debitAllList: [],
        accCodeCredit: '', // input search
        creditAllList: [],
        selectedItemPK: null,
        gridType: null,

        confirmDeleteMaster: false,
        selectedRowKeysDebit: [],
        selectedRowKeysCredit: []
    }),

    created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK
        this.getListCodes().then(() => {
            this.initMaster()
        })
    },

    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        isNotAuto() {
            if (this.masterData.SYS_YN === "N" || this.masterData.AUTO_YN === "N") {
                return true
            }
            return false
        },
        leftHeaders() {
            return [{
                    dataField: "TR_TYPE",
                    caption: this.$t("trans_code")
                },
                {
                    dataField: "TR_TPNM",
                    caption: this.$t("trans_name")
                }
            ];
        },
        debitCreditHeaders() {
            return [{
                    dataField: "DRCR_ORD",
                    caption: this.$t("order")
                },
                {
                    dataField: "CODEGRP",
                    caption: this.$t("acc_grp_code_yn"),
                    editCellTemplate: "active-template",
                    showEditorAlways: true,
                    cssClass: "cell-align-center"
                },
                {
                    dataField: "ACGRPCODE",
                    caption: this.$t("acc_grp_code"),
                    allowEditing: false
                },
                {
                    dataField: "ACGRPNAME",
                    caption: this.$t("acc_grp_name"),
                    allowEditing: false
                }
            ]
        },
        debitCreditAllHeaders() {
            return [{
                    dataField: "AC_CD",
                    caption: this.$t("acc_code")
                },
                {
                    dataField: "AC_NM",
                    caption: this.$t("acc_name")
                }
            ]
        },
        limitHeightLeft() {
            return this.formContainerHeight - 160;
            // if (this.$vuetify.breakpoint.lgAndUp) {
            //     return (this.formContainerHeight - $("#leftSearchPanel").height()) - 50
            // } else if (this.$vuetify.breakpoint.mdAndDown && !this.$vuetify.breakpoint.xsOnly) {
            //     return ((this.formContainerHeight * 0.5) - $("#leftSearchPanel").height()) - 50
            // } else {
            //     return;
            // }
        },
        limitHeightRight() {
            return (this.formContainerHeight - 120)/3;
        },
        dcGridHeight() {
            return (this.formContainerHeight - 120)/3; 
        },
        accGroupPKsDebit() {
            if (this.debitList.length) {
                return this.debitList.map(x => x.TAC_ABTRACGRP_PK).filter(x => x).toString()
            }
            return ''
        },
        accGroupPKsCredit() {
            if (this.creditList.length) {
                return this.creditList.map(x => x.TAC_ABTRACGRP_PK).filter(x => x).toString()
            }
            return ''
        },
        accCodePKsDebit() {
            if (this.debitList.length) {
                return this.debitList.map(x => x.TAC_ABACCTCODE_PK).filter(x => x).toString()
            }
            return ''
        },
        accCodePKsCredit() {
            if (this.creditList.length) {
                return this.creditList.map(x => x.TAC_ABACCTCODE_PK).filter(x => x).toString()
            }
            return ''
        }
    },

    watch: {
        selectedTransGroup(val) {
            if (val) {
                this.masterData.TR_GRP = val
            }
        }
    },

    methods: {
        async getListCodes() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY",
                para: [this.user.PK]
            }
            const result = await this._dsoCall(dso, "select", false)
            this.companyList = result ? result : []
            this.selectedCompany = this.companyList[0].PK;
            this.transGroupList = await this._getCommonCode("ACAB0070", this.selectedCompany)
            this.selectedTransGroup = this.transGroupList[0].CODE
            this.voucherEventList = await this._getCommonCode("ACAB0040", this.selectedCompany)
            this.voucherTypeList = await this._getCommonCode("ACAB0060")
        },

        async search() {
            const params = this._formatNullValuesToEmpty([this.selectedCompany, this.selectedTransGroup, this.inputTransCodeName])
            const dso = {
                type: "grid",
                selpro: "AC_SEL_6015050_ABTRTYPE",
                para: params
            }
            const result = await this._dsoCall(dso, "select", false)
            this.dataListLeft = result ? result : []
            this.$refs.dataGridLeft.instance.clearSelection()
        },

        async getTransGroupList() {
            this.transGroupList = await this._getCommonCode("ACAB0070", this.selectedCompany)
            this.search()
        },

        async onGridLeftClick({
            key
        }) {
            this.listLeftKey = key
            this.$refs.masterForm.resetValidation()
            const dso_master = {
                type: "control",
                selpro: "AC_SEL_6015050_MASTER",
                para: [key]
            }
            const master_result = await this._dsoCall(dso_master, 'select', false)
            this.masterData = master_result ? {
                ...master_result
            } : {}

            const dso_debit = {
                type: "grid",
                selpro: "AC_SEL_6015050_STAND_ENTRY_D",
                para: [key, "D"]
            }
            const result_debit = await this._dsoCall(dso_debit, 'select', false)
            this.debitList = result_debit ? result_debit : []
            this.$refs.debitGrid.instance.clearSelection()

            const dso_credit = {
                type: "grid",
                selpro: "AC_SEL_6015050_STAND_ENTRY_D",
                para: [key, "C"]
            }
            const result_credit = await this._dsoCall(dso_credit, 'select', false)
            this.creditList = result_credit ? result_credit : []
            this.$refs.creditGrid.instance.clearSelection()

            this.getDebitAllList()
            this.getCreditAllList()
        },

        async getDebitAllList() {
            const dso_debit_all = {
                type: "grid",
                selpro: "AC_SEL_6015050_ACC_IN_TRANS",
                para: [this.accGroupPKsDebit, this.accCodePKsDebit, !this.accCodeDebit ? '' : this.accCodeDebit, this.selectedCompany]
            }
            const result_debit_all = await this._dsoCall(dso_debit_all, 'select', false)
            this.debitAllList = result_debit_all ? result_debit_all : []
            this.$refs.debitAllGrid.instance.clearSelection()
        },

        async getCreditAllList() {
            const dso_credit_all = {
                type: "grid",
                selpro: "AC_SEL_6015050_ACC_IN_TRANS",
                para: [this.accGroupPKsCredit, this.accCodePKsCredit, !this.accCodeCredit ? '' : this.accCodeCredit, this.selectedCompany]
            }
            const result_credit_all = await this._dsoCall(dso_credit_all, 'select', false)
            this.creditAllList = result_credit_all ? result_credit_all : []
            this.$refs.debitAllGrid.instance.clearSelection()
        },
        async onClickButtonMst(obj) {
            switch (obj) {
                case 'initMaster':
                    this.initMaster();
                    break;
                case 'saveMaster':
                    this.saveMaster();
                    break;
                case 'deteleMaster':
                    this.$refs.confirm_dialog.showConfirm(this.$t("do_you_want_to_delete"));
                    break;

            }
        },
        initMaster() {
            this.elName = [
                "_rowstatus", "PK", "TR_GRP", "TR_TYPE", "SYS_YN", "TR_TPNM", "TR_TPLNM", "TR_TPKNM",
                "SLIPREMARKENG", "SLIPREMARKLOCAL", "SLIPREMARKKOR",
                "TR_EVENT", "VOUCHER_TYPE", "USE_YN", "USER_ID", "AUTO_YN",
                "TCO_COMPANY_PK", "EXPLAIN_ENG", "EXPLAIN_LOCAL", "EXPLAIN_KOR"
            ]
            this.masterData = this._initObject(this.elName)
            this.masterData.TR_GRP = this.selectedTransGroup
            this.masterData.TR_EVENT = 'GS'
            this.masterData.VOUCHER_TYPE = 'G'
            this.masterData.SYS_YN = "N"
            this.masterData.AUTO_YN = "Y"
            this.masterData.USE_YN = "Y"
            this.masterData.TCO_COMPANY_PK = this.selectedCompany

            this.debitList = []
            this.creditList = []
            this.debitAllList = []
            this.creditAllList = []
        },
        async saveMaster() {
            if (this.$refs.masterForm.validate()) {
                this.formIsValid = true
                if (this.masterData._rowstatus === "") {
                    this.masterData._rowstatus = "u"
                }
                const dso = {
                    type: "control",
                    selpro: "AC_SEL_6015050_MASTER",
                    updpro: "AC_UPD_6015050_MASTER",
                    para: [this.masterData.PK],
                    elname: this.elName,
                    data: this.masterData
                }
                const result = await this._dsoCall(dso, "update", true)
                if (result) {
                    this.masterData = result
                    this.search()
                    this.saveGrid()
                }
            } else {
                this.formIsValid = false
                if (this.isNotAuto) {
                    if (this.$refs.transCodeInput.messagesToDisplay[0]) {
                        this.showNotification("danger", `${this.$refs.transCodeInput.messagesToDisplay[0]} - ${this.$refs.transCodeInput.label}`, "", 5000)
                    }
                }
                if (this.$refs.transNameInput.messagesToDisplay[0]) {
                    this.showNotification("danger", `${this.$refs.transNameInput.messagesToDisplay[0]} - ${this.$refs.transNameInput.label}`, "", 5000)
                }
            }
        },
        async deleteMaster() {
            if (this.masterData._rowstatus !== "i" || this.masterData._rowstatus !== "u") {
                this.masterData._rowstatus = "d"
            }
            const dso = {
                type: "control",
                selpro: "AC_SEL_6015050_MASTER",
                updpro: "AC_UPD_6015050_MASTER",
                para: [this.masterData.PK],
                elname: this.elName,
                data: this.masterData
            }
            const result = await this._dsoCall(dso, "update", true)
            if (result) {
                this.initMaster()
                this.search()
            }
            this.masterData._rowstatus = "";
        },
        checkUpdatedItem(e) {
            if (!e.cancel) {
                if (e.data._rowstatus !== "i") {
                    e.data._rowstatus = 'u'
                }
            }
        },

        saveGrid() {
            const self = this
            // Save Debit
            this.$refs.debitGrid.instance.saveEditData().then(async () => {
                const dataIsModified = this.debitList.some(x => x._rowstatus !== "")

                this.debitList.forEach(function (item) {
                    if (item._rowstatus !== "") {
                        item.TAC_ABTRTYPE_PK = self.masterData.PK;
                        if (item.TAC_ABTRACGRP_PK == "" && item.TAC_ABACCTCODE_PK == "") {
                            item._rowstatus = "";
                        }
                    }
                });
                if (dataIsModified) {
                    const dso = {
                        type: "grid",
                        selpro: "AC_SEL_6015050_STAND_ENTRY_D",
                        updpro: "AC_UPD_6015050_STAND_ENTRY_D",
                        para: [this.masterData.PK, "D"],
                        elname: ["_rowstatus", "PK", "DRCR_ORD", "CODEGRP", "ACGRPCODE", "ACGRPNAME", "DRCR_TYPE", "TAC_ABACCTCODE_PK", "TAC_ABTRTYPE_PK", "TAC_ABTRACGRP_PK"],
                        requirecol: ["ACGRPCODE", "ACGRPNAME", "DRCR_TYPE"],
                        data: this.debitList
                    }
                    const result = await this._dsoCall(dso, 'update', false)
                    if (result) {
                        this.debitList = result
                    }
                    this.$refs.debitGrid.instance.clearSelection()
                }
            })
            // Save Credit
            this.$refs.creditGrid.instance.saveEditData().then(async () => {
                this.creditList.forEach(function (item) {
                    if (item._rowstatus !== "") {
                        item.TAC_ABTRTYPE_PK = self.masterData.PK;
                        if (item.TAC_ABTRACGRP_PK == "" && item.TAC_ABACCTCODE_PK == "") {
                            item._rowstatus = "";
                        }
                    }
                });
                const dataIsModified = this.creditList.some(x => x._rowstatus !== "")
                if (dataIsModified) {
                    const dso = {
                        type: "grid",
                        selpro: "AC_SEL_6015050_STAND_ENTRY_D",
                        updpro: "AC_UPD_6015050_STAND_ENTRY_D",
                        para: [this.masterData.PK, "C"],
                        elname: ["_rowstatus", "PK", "DRCR_ORD", "CODEGRP", "ACGRPCODE", "ACGRPNAME", "DRCR_TYPE", "TAC_ABACCTCODE_PK", "TAC_ABTRTYPE_PK", "TAC_ABTRACGRP_PK"],
                        requirecol: ["ACGRPCODE", "ACGRPNAME", "DRCR_TYPE"],
                        data: this.creditList
                    }
                    const result = await this._dsoCall(dso, 'update', false)
                    if (result) {
                        this.creditList = result
                    }
                    this.$refs.creditGrid.instance.clearSelection()
                }
            })
        },

        addNew(type) {
            switch (type) {
                case 'debit':
                    this.debitList.unshift({
                        _rowstatus: "i",
                        PK: this._uniqueID(),
                        DRCR_ORD: '',
                        CODEGRP: 0,
                        ACGRPCODE: '',
                        ACGRPNAME: '',
                        DRCR_TYPE: 'D',
                        TAC_ABACCTCODE_PK: '',
                        TAC_ABTRTYPE_PK: this.masterData.PK,
                        TAC_ABTRACGRP_PK: ''
                    })
                    break
                case 'credit':
                    this.creditList.unshift({
                        _rowstatus: "i",
                        PK: this._uniqueID(),
                        DRCR_ORD: '',
                        CODEGRP: 0,
                        ACGRPCODE: '',
                        ACGRPNAME: '',
                        DRCR_TYPE: 'C',
                        TAC_ABACCTCODE_PK: '',
                        TAC_ABTRTYPE_PK: this.masterData.PK,
                        TAC_ABTRACGRP_PK: ''
                    })
                    break
            }
        },

        valueChanged(e, type, colName, rowPK) {
            const newValue = e ? -1 : 0
            this.changeValue(newValue, type, colName, rowPK)
        },

        changeValue(value, type, key, pk) {
            if (type === "debit") {
                this.debitList.map((item, index) => {
                    if (item.PK === pk) {
                        this.$set(item, key, value)
                        if (item.PK && item._rowstatus !== "i") {
                            item._rowstatus = "u"
                        }
                    }
                })
            } else {
                this.creditList.map((item, index) => {
                    if (item.PK === pk) {
                        this.$set(item, key, value)
                        if (item.PK && item._rowstatus !== "i") {
                            item._rowstatus = "u"
                        }
                    }
                })
            }
        },

        onCellDblClickDebit({
            column,
            key,
            rowType
        }) {
            if (rowType === "data" && column.dataField === "CODEGRP" || column.dataField === "ACGRPCODE" || column.dataField === "ACGRPNAME") {
                this.selectedItemPK = key
                this.openAccGroupCodeDialog('D')
            }
        },

        onCellDblClickCredit({
            column,
            key,
            rowType
        }) {
            if (rowType === "data" && column.dataField === "CODEGRP" || column.dataField === "ACGRPCODE" || column.dataField === "ACGRPNAME") {
                this.selectedItemPK = key
                this.openAccGroupCodeDialog('C')
            }
        },

        async openAccGroupCodeDialog(type) {
            await this._clearCache("N"); // không hiện notification
            this.gridType = type
            this.$refs.accGroupCodeDialog.dialogIsShow = true
        },

        handleReturnedAGC(datas, option) {
            //console.log(datas);
            switch (this.gridType) {
                case "D":
                    this.mappingDebit(datas, option)
                    break
                case "C":
                    this.mappingCredit(datas, option)
                    break
            }
        },

        mappingDebit(datas, option) {
            if (datas.length) {
                console.log(datas)
                datas.forEach(item => {
                    // Replace items that exist
                    const rowIndex = this.debitList.findIndex(x => x.PK === this.selectedItemPK)
                    if (rowIndex > -1) {
                        if (!this.debitList[rowIndex]._rowstatus === "") {
                            this.debitList[rowIndex]._rowstatus = "u"
                        }
                        this.debitList[rowIndex].DRCR_ORD = option === "group" ? -1 : 0
                        this.debitList[rowIndex].CODEGRP = option === "group" ? 0 : -1
                        this.debitList[rowIndex].ACGRPCODE = item.CODE
                        this.debitList[rowIndex].ACGRPNAME = item.NAME
                        this.debitList[rowIndex].TAC_ABACCTCODE_PK = option === "group" ? "" : item.PK
                        this.debitList[rowIndex].TAC_ABTRTYPE_PK = this.masterData.PK
                        this.debitList[rowIndex].TAC_ABTRACGRP_PK = option === "group" ? item.PK : ""
                        this.selectedItemPK = null
                    }
                    // Add new unexist items
                    else {
                        this.debitList.unshift({
                            _rowstatus: "i",
                            PK: this._uniqueID(),
                            DRCR_ORD: option === "group" ? -1 : 0,
                            CODEGRP: option === "group" ? 0 : -1,
                            ACGRPCODE: item.CODE,
                            ACGRPNAME: item.NAME,
                            DRCR_TYPE: 'D',
                            TAC_ABACCTCODE_PK: option === "group" ? "" : item.PK,
                            TAC_ABTRTYPE_PK: this.masterData.PK,
                            TAC_ABTRACGRP_PK: option === "group" ? item.PK : ""
                        })
                    }
                })
                this.getDebitAllList()
            }
        },

        mappingCredit(datas, option) {
            if (datas.length) {
                datas.forEach(item => {
                    // Replace items that exist
                    const rowIndex = this.creditList.findIndex(x => x.PK === this.selectedItemPK)
                    if (rowIndex > -1) {
                        if (!this.creditList[rowIndex]._rowstatus === "") {
                            this.creditList[rowIndex]._rowstatus = "u"
                        }
                        this.creditList[rowIndex].DRCR_ORD = option === "group" ? -1 : 0
                        this.creditList[rowIndex].CODEGRP = option === "group" ? 0 : -1
                        this.creditList[rowIndex].ACGRPCODE = item.CODE
                        this.creditList[rowIndex].ACGRPNAME = item.NAME
                        this.creditList[rowIndex].TAC_ABACCTCODE_PK = option === "group" ? "" : item.PK
                        this.creditList[rowIndex].TAC_ABTRTYPE_PK = this.masterData.PK
                        this.creditList[rowIndex].TAC_ABTRACGRP_PK = option === "group" ? item.PK : ""
                        this.selectedItemPK = null
                    }
                    // Add new unexist items
                    else {
                        this.creditList.unshift({
                            _rowstatus: "i",
                            PK: this._uniqueID(),
                            DRCR_ORD: option === "group" ? -1 : 0,
                            CODEGRP: option === "group" ? 0 : -1,
                            ACGRPCODE: item.CODE,
                            ACGRPNAME: item.NAME,
                            DRCR_TYPE: 'C',
                            TAC_ABACCTCODE_PK: option === "group" ? "" : item.PK,
                            TAC_ABTRTYPE_PK: this.masterData.PK,
                            TAC_ABTRACGRP_PK: option === "group" ? item.PK : ""
                        })
                    }
                })
                this.getCreditAllList()
            }
        },

        onSelectionChangedDebit({
            selectedRowKeys
        }) {
            this.selectedRowKeysDebit = selectedRowKeys
        },

        onSelectionChangedCredit({
            selectedRowKeys
        }) {
            this.selectedRowKeysCredit = selectedRowKeys
        },

        markDelete(type) {
            if (type === "debit") {
                if (this.selectedRowKeysDebit.length) {
                    for (let i = 0; i < this.debitList.length; i++) {
                        const code = this.debitList[i]
                        for (let j = 0; j < this.selectedRowKeysDebit.length; j++) {
                            const item = this.selectedRowKeysDebit[j]
                            if (item === code.PK) {
                                if (code._rowstatus !== "d") {
                                    code._rowstatus = "d"
                                    this.setMarkedDeleteRowColor('debitGrid', true, i)
                                } else {
                                    code._rowstatus = ""
                                    this.setMarkedDeleteRowColor('debitGrid', false, i)
                                }
                            }
                        }
                    }
                } else {
                    this.debitList.forEach((item, index) => {
                        if (item._rowstatus === "d") {
                            item._rowstatus = ""
                            this.setMarkedDeleteRowColor('debitGrid', false, index)
                        }
                    })
                }
            } else {
                if (this.selectedRowKeysCredit.length) {
                    for (let i = 0; i < this.creditList.length; i++) {
                        const code = this.creditList[i]
                        for (let j = 0; j < this.selectedRowKeysCredit.length; j++) {
                            const item = this.selectedRowKeysCredit[j]
                            if (item === code.PK) {
                                if (code._rowstatus !== "d") {
                                    code._rowstatus = "d"
                                    this.setMarkedDeleteRowColor('creditGrid', true, i)
                                } else {
                                    code._rowstatus = ""
                                    this.setMarkedDeleteRowColor('creditGrid', false, i)
                                }
                            }
                        }
                    }
                } else {
                    this.creditList.forEach((item, index) => {
                        if (item._rowstatus === "d") {
                            item._rowstatus = ""
                            this.setMarkedDeleteRowColor('creditGrid', false, index)
                        }
                    })
                }
            }
        }
    }
};
</script>
