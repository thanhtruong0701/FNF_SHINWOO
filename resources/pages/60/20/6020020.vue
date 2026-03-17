<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row>
        <!-- Left Side  -->
        <v-col lg="4" md="4" sm="5" cols="12">
            <v-card outlined tile :height="limitHeight" :style="`overflow-y: scroll;`">
                <v-container fluid>
                    <!-- Search Panel -->
                    <v-row dense align="center" justify="center">
                        <v-col lg="12" cols="12">
                            <v-select dense cache-items hide-details outlined item-value="PK" item-text="TEXT" :label="$t('company', 'common')" :items="companyList" v-model="selectedCompany"  >
                            </v-select>
                        </v-col>
                        <v-col lg="6" cols="12">
                            <v-text-field clearable dense hide-details outlined :label="$t('deposit_code')" v-model="searchDepoCode" @keypress.enter="search"></v-text-field>
                        </v-col>
                        <!-- Biz Place -->
                        <v-col lg="6" cols="12">
                            <v-select dense outlined hide-details :rules="validationRule.require" item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace" @keypress.enter="search"></v-select>
                        </v-col>
                        <v-col lg="11" cols="10">
                            <v-text-field clearable dense hide-details outlined :label="$t('bank_acc_no')" v-model="searchBankacc" @keypress.enter="search"></v-text-field>
                        </v-col>
                        <v-col lg="1" cols="2">
                            <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="search">
                                <v-icon>mdi-magnify</v-icon>
                            </v-btn>
                        </v-col>
                    </v-row>
                    <!-- Tree List -->
                    <v-row dense>
                        <v-col>
                            <v-treeview activatable dense hoverable class="pointer flex-shrink-1 text-caption" item-key="PK" item-text="NAME" :active.sync="activeNodes" :color="currentTheme" :items="treeList" item-children="childMenu" @update:active="getSelectedNode" transition return-object>
                                <template v-slot:prepend="{ item, open }">
                                    <v-icon v-if="item.LEAF === 0">{{
                    open ? "mdi-folder-open" : "mdi-folder"
                  }}</v-icon>
                                    <v-icon v-else>mdi-file</v-icon>
                                </template>
                            </v-treeview>

                            <!--<v-treeview activatable dense hoverable return-object transition class="pointer" item-key="PK" item-text="FORM_NM" item-children="childMenu" 
                  :active.sync="active" :color="currentTheme" :items="menuList" @update:active="getSelectedMenu">
                    <template v-slot:prepend="{ item, open }">
                      <v-icon v-if="item.LEAF === 0">
                        {{ open ? 'mdi-folder-open' : 'mdi-folder' }}
                      </v-icon>
                      <v-icon v-else>mdi-file</v-icon>            
                    </template>
                </v-treeview>-->
                        </v-col>
                    </v-row>
                </v-container>
            </v-card>

        </v-col>
        <!-- Right Side -->
        <v-col lg="8" md="8" sm="7" cols="12">
            <v-card outlined tile :height="limitHeight" :style="`overflow-y: scroll;`">
                <v-container fluid class="py-0">
                    <v-row dense align="start" justify="space-between">
                        <!-- Action Buttons -->
                        <v-col lg="4" cols="6" class="text-right">
                            <v-text-field class="extraDenseTextField" height="40" clearable hide-details dense outlined validate-on-blur background-color="yellow lighten-3" :label="$t('deposit_code')" :rules="validationRule.nameRules" v-model="txt_deposit_code">
                            </v-text-field>
                        </v-col>
                        <v-col lg="3" cols="12">
                            <v-select class="extraDenseTextField" height="30" clearable hide-details dense outlined validate-on-blur background-color="yellow lighten-3" item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace_V2" :rules="validationRule.selectRules">
                            </v-select>
                        </v-col>
                        <v-col lg="1" cols="12">
                            <v-checkbox dense class="my-1" :label="$t('active')" true-value="Y" false-value="N" v-model="use_yn"></v-checkbox>
                        </v-col>
                        <v-col lg="4" cols="6" class="text-right">
                             <div class="d-flex">
                                <BaseButton icon_type="new" :btn_text="$t('addnew')" :disabled="isProcessing" @onclick="addNew" />
                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="save" />
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing " @onclick="openDeleteDialog" />
                                <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="exportReport" />
                            </div>
                            <!-- Add -->
                            <!-- <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-btn icon tile v-on="on" color="success" :disabled="isProcessing" @click="addNew">
                                        <v-icon>mdi-plus-thick</v-icon>
                                    </v-btn>
                                </template>
                                <span>{{ $t('add', 'common') }}</span>
                            </v-tooltip> -->
                            <!-- Save -->
                            <!-- <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-btn icon tile v-on="on" :color="currentTheme" :disabled="isProcessing" @click="save">
                                        <v-icon>mdi-content-save</v-icon>
                                    </v-btn>
                                </template>
                                <span>{{ $t('save', 'common') }}</span>
                            </v-tooltip> -->
                            <!-- Delete -->
                            <!-- <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-btn icon tile v-on="on" color="error" :disabled="isProcessing" @click="openDeleteDialog">
                                        <v-icon>mdi-delete</v-icon>
                                    </v-btn>
                                </template>
                                <span>{{ $t('delete', 'common') }}</span>
                            </v-tooltip> -->
                            <!-- Report -->
                            <!-- <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-btn icon tile v-on="on" :color="currentTheme" :disabled="isProcessing" @click="exportReport">
                                        <v-icon>mdi-file-excel</v-icon>
                                    </v-btn>
                                </template>
                                <span>{{ $t('report', 'common') }}</span>
                            </v-tooltip> -->
                        </v-col>
                        <!-- Form -->
                        <v-form lazy-validation ref="entryForm" v-model="formIsValid">
                            <v-container fluid class="py-0">
                                <v-row dense align="start" justify="space-between">
                                    <v-col lg="6" cols="12">

                                    </v-col>
                                    <v-col lg="6" v-if="$vuetify.breakpoint.lgAndUp"></v-col>
                                    <v-col lg="4" cols="12">
                                        <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined validate-on-blur background-color="yellow lighten-3" :label="$t('bank_acc_no')" :rules="validationRule.nameRules" v-model="txt_bank_acc_no" @change="onCreateBankId">
                                        </v-text-field>
                                    </v-col>
                                    <v-col lg="4" cols="12">
                                        <v-select class="extraDenseTextField" height="30" clearable hide-details dense outlined validate-on-blur background-color="yellow lighten-3" item-value="CODE" item-text="NAME" :label="$t('currency')" :items="ccylist" :rules="validationRule.selectRules" v-model="lst_currency" @change="onCreateBankId">
                                        </v-select>
                                    </v-col>
                                    <v-col lg="4" cols="12">
                                        <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined :label="$t('swift_code')" v-model="txt_swift_code">
                                        </v-text-field>
                                    </v-col>
                                    <v-col lg="4" cols="12">
                                        <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined validate-on-blur background-color="yellow lighten-3" :label="$t('bank_id')" :rules="validationRule.nameRules" @click="onCreateBankId" v-model="txt_bank_id">
                                        </v-text-field>
                                    </v-col>
                                    <v-col lg="8" cols="12">
                                        <v-select class="extraDenseTextField" height="30" clearable hide-details dense outlined validate-on-blur background-color="yellow lighten-3" item-value="CODE" item-text="NAME" :label="$t('customer')" :items="partnerlist" :rules="validationRule.selectRules" @change="getPartnerID" v-model="lst_customer">
                                        </v-select>
                                    </v-col>

                                    <v-col lg="4" cols="12">
                                        <v-text-field class="extraDenseTextField" height="30" hide-details dense outlined validate-on-blur background-color="yellow lighten-3" :label="$t('account_code')" :rules="validationRule.nameRules" v-model="txt_account_code">
                                            <template v-slot:append>
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-icon small v-on="on" :color="currentTheme" @click="openAccdDialog">mdi-window-restore</v-icon>
                                                    </template>
                                                    <span>{{ $t('account_code') }}</span>
                                                </v-tooltip>
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-icon small v-on="on" :color="currentTheme" @click="txt_account_code = '', AC_PK = ''">mdi-eraser</v-icon>
                                                    </template>
                                                    <span>{{ $t('reset_ac_cd') }}</span>
                                                </v-tooltip>
                                            </template>
                                        </v-text-field>
                                    </v-col>
                                    <v-col lg="8" cols="12">
                                        <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined validate-on-blur background-color="yellow lighten-3" :label="$t('account_nm')" :rules="validationRule.nameRules" v-model="txt_account_nm">
                                        </v-text-field>
                                    </v-col>
                                    <v-col lg="6" cols="12">
                                        <v-select class="extraDenseTextField" height="30" clearable hide-details dense outlined background-color="yellow lighten-3" item-value="CODE" item-text="NAME" :items="deposit_kind_list" :label="$t('deposit_kind')" v-model="lst_deposit_kind">
                                        </v-select>
                                    </v-col>
                                    <v-col lg="6" cols="12">
                                        <v-select class="extraDenseTextField" height="30" hide-details dense outlined item-value="CODE" item-text="NAME" :items="bank_type_list" :label="$t('bank_type')" v-model="lst_bank_type">
                                        </v-select>
                                    </v-col>
                                    <v-col lg="6" cols="12">
                                        <v-select class="extraDenseTextField" height="30" clearable hide-details dense outlined validate-on-blur background-color="yellow lighten-3" item-value="CODE" item-text="NAME" :items="interest_kind_list" :label="$t('interest_kind')" :rules="validationRule.selectRules" v-model="lst_interest_kind">
                                        </v-select>
                                    </v-col>
                                    <v-col lg="6" cols="12">
                                        <v-select class="extraDenseTextField" height="30" hide-details dense outlined item-value="CODE" item-text="NAME" :items="branch_list" :label="$t('branch')" v-model="lst_branch">
                                        </v-select>
                                    </v-col>
                                    <v-col lg="6" cols="12">
                                        <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined :label="$t('deposit_owner')" v-model="txt_deposit_owner">
                                        </v-text-field>
                                    </v-col>
                                    <v-col lg="6" cols="12">
                                        <v-select class="extraDenseTextField" height="30" clearable hide-details dense outlined item-value="CODE" item-text="NAME" :items="province_list" :label="$t('province')" v-model="lst_province"></v-select>
                                    </v-col>

                                    <v-col lg="3" cols="12">
                                        <v-menu offset-y min-width="290px" transition="scale-transition" :close-on-content-click="false" v-model="contract_dateMenu">
                                            <template v-slot:activator="{ on }">
                                                <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined readonly validate-on-blur v-on="on" :label="$t('contract_date')" :value="formatDate(contract_date)">
                                                </v-text-field>
                                            </template>
                                            <v-date-picker no-title :color="currentTheme" :locale="curLang.CODE" v-model="contract_date" @input="contract_dateMenu = false">
                                            </v-date-picker>
                                        </v-menu>
                                    </v-col>
                                    <v-col lg="3" cols="12">
                                        <v-menu offset-y min-width="290px" transition="scale-transition" :close-on-content-click="false" v-model="closing_dateMenu">
                                            <template v-slot:activator="{ on }">
                                                <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined readonly validate-on-blur v-on="on" :label="$t('closing_date')" :value="formatDate(closing_date)">

                                                </v-text-field>
                                            </template>
                                            <v-date-picker no-title :color="currentTheme" :locale="curLang.CODE" v-model="closing_date" @input="closing_dateMenu = false">

                                            </v-date-picker>
                                        </v-menu>
                                    </v-col>

                                    <v-col lg="3" cols="12">
                                        <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined :label="$t('interest_rate')" v-model="txt_interest_rate">
                                        </v-text-field>
                                    </v-col>
                                    <v-col lg="3" cols="12">
                                        <v-menu offset-y min-width="290px" transition="scale-transition" :close-on-content-click="false" v-model="expire_dateMenu">
                                            <template v-slot:activator="{ on }">
                                                <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined readonly validate-on-blur v-on="on" :label="$t('expire_date')" :value="formatDate(expire_date)">
                                                </v-text-field>
                                            </template>
                                            <v-date-picker no-title :color="currentTheme" :locale="curLang.CODE" v-model="expire_date" @input="expire_dateMenu = false">
                                            </v-date-picker>
                                        </v-menu>
                                    </v-col>
                                    <v-col lg="4" cols="12">
                                        <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined :label="$t('time_deposit')" v-model="txt_time_deposit">
                                        </v-text-field>
                                    </v-col>
                                    <v-col lg="4" cols="12">
                                        <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined :label="$t('spread')" v-model="txt_spread">
                                        </v-text-field>
                                    </v-col>
                                    <v-col lg="4" cols="12">
                                        <v-menu offset-y min-width="290px" transition="scale-transition" :close-on-content-click="false" v-model="basic_interest_stand_dateMenu">
                                            <template v-slot:activator="{ on }">
                                                <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined readonly validate-on-blur v-on="on" :label="$t('basic_interest_stand_date')" :value="formatDate(basic_interest_stand_date)">
                                                </v-text-field>
                                            </template>
                                            <v-date-picker no-title :color="currentTheme" :locale="curLang.CODE" v-model="basic_interest_stand_date" @input="basic_interest_stand_dateMenu = false">
                                            </v-date-picker>
                                        </v-menu>
                                    </v-col>

                                    <v-col lg="4" cols="12">
                                        <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined :label="$t('due_amount')" v-model="txt_due_amount">
                                        </v-text-field>
                                    </v-col>
                                    <v-col lg="4" cols="12">
                                        <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined :label="$t('interest_period')" v-model="txt_interest_period">
                                        </v-text-field>
                                    </v-col>
                                    <v-col lg="4" cols="12">
                                        <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined :label="$t('interest')" v-model="txt_interest">
                                        </v-text-field>
                                    </v-col>

                                    <v-col lg="4" cols="12">
                                        <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined :label="$t('principle_amount')" v-model="txt_principle_amount">
                                        </v-text-field>
                                    </v-col>
                                    <v-col lg="4" cols="12">
                                        <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined :label="$t('remainder')" v-model="txt_remainder">
                                        </v-text-field>
                                    </v-col>
                                    <v-col lg="4" cols="12">
                                        <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined :label="$t('deposit_guaranty_money')" v-model="txt_deposit_guaranty_money">
                                        </v-text-field>
                                    </v-col>

                                    <v-col lg="4" cols="12">
                                        <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined :label="$t('deposit_limit_amount')" v-model="txt_deposit_limit_amount">
                                        </v-text-field>
                                    </v-col>
                                    <v-col lg="4" cols="12">
                                        <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined :label="$t('deposit_turning_date')" v-model="deposit_turning_date">
                                        </v-text-field>

                                    </v-col>
                                    <v-col lg="4" cols="12">
                                        <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined :label="$t('total_settle_count')" v-model="txt_total_settle_count">
                                        </v-text-field>
                                    </v-col>

                                    <v-col lg="4" cols="12">
                                        <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined :label="$t('settle_period')" v-model="txt_settle_period">
                                        </v-text-field>
                                    </v-col>
                                    <v-col lg="4" cols="12">
                                        <v-menu offset-y min-width="290px" transition="scale-transition" :close-on-content-click="false" v-model="first_settle_dateMenu">
                                            <template v-slot:activator="{ on }">
                                                <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined readonly validate-on-blur v-on="on" :label="$t('first_settle_date')" :value="formatDate(first_settle_date)">
                                                </v-text-field>
                                            </template>
                                            <v-date-picker no-title :color="currentTheme" :locale="curLang.CODE" v-model="first_settle_date" @input="first_settle_dateMenu = false">
                                            </v-date-picker>
                                        </v-menu>
                                    </v-col>
                                    <v-col lg="4" cols="12">
                                        <v-text-field class="extraDenseTextField" height="30" clearable hide-details dense outlined :label="$t('settle_amount_each_month')" v-model="txt_settle_amount_each_month">
                                        </v-text-field>
                                    </v-col>
                                </v-row>
                            </v-container>
                        </v-form>
                    </v-row>
                </v-container>
            </v-card>
        </v-col>
    </v-row>
    <v-text-field v-show="false" v-model="txt_account_bank"></v-text-field>
    <Accd-dialog ref="AccdDialog" :companyPK="user.TCO_COMPANY_PK" @returnAccountInfo="handleReturnData"></Accd-dialog>
    <delete-dialog ref="deleteDialog" :deleteProps="deleteProps" @returnDeletedItem="removeDeletedItem"></delete-dialog>
</v-container>
</template>

<script>
import listToTree from "list-to-tree-lite"
const findValueDeep = require('deepdash/findValueDeep');
import {
    DxTreeList,
    DxSelection,
    DxColumn
} from 'devextreme-vue/tree-list';

import moment from "moment"
export default {
    layout: 'default',
    middleware: 'user',

    components: {
        DxTreeList,
        DxSelection,
        DxColumn,
        AccdDialog: () => import("@/components/dialog/AccountDialog"),
        DeleteDialog: () => import("@/components/dialog/DeleteDialog")
    },

    data: () => ({
        companyList: [],
        selectedCompany: '',
        searchDepoCode: '',
        searchBankacc: '',
        treeList: [],
        activeNodes: [],
        AC_PK: '',
        txt_account_code: '',
        txt_account_nm: '',
        active: 'Y',
        contract_dateMenu: false,
        contract_date: '',
        closing_dateMenu: false,
        closing_date: '',
        expire_dateMenu: false,
        expire_date: '',
        basic_interest_stand_dateMenu: false,
        basic_interest_stand_date: '',
        first_settle_dateMenu: false,
        first_settle_date: '',
        description: '',
        companyGroupList: [],
        ccylist: [],
        partnerlist: [],
        companyGroup: '',
        bank_type_list: [],
        branch_list: [],
        deposit_kind_list: [],
        province_list: [],
        interest_kind_list: [],
        lst_interest_kind: '',
        tac_abdepomt_pk: '',
        tco_company_pk: '',
        txt_deposit_code: '',
        lst_deposit_kind: '',
        txt_swift_code: '',
        txt_bank_acc_no: '',
        txt_bank_id: '',
        lst_currency: '',
        txt_deposit_owner: '',
        use_yn: 'Y',
        txt_interest_rate: '',
        txt_spread: '',
        txt_due_amount: '',
        txt_interest_period: '',
        txt_interest: '',
        txt_principle_amount: '',
        txt_remainder: '',
        txt_deposit_guaranty_money: '',
        txt_deposit_limit_amount: '',
        cur_insdt: '',
        txt_total_settle_count: '',
        fir_settdt: '',
        txt_settle_period: '',
        uni_settamt: '',
        depo_period: '',
        lst_bank_type: '',
        lst_customer: '',
        lst_province: '',
        lst_branch: '',
        deposit_turning_date: '',
        txt_settle_amount_each_month: '',
        txt_time_deposit: '',
        formIsValid: undefined,
        deleteProps: {},
        selected_depo: '',
        txt_account_bank: '',
        bizPlaceList: [],
        lstBizPlace: "",
        lstBizPlace_V2: "",
        bizPlaceList_V2: [],
    }),

    async created() {
        //this.selectedCompany = this.user.TCO_COMPANY_PK
		const dso_company_list = {
			type: 'list',
			selpro: 'SYS_SEL_LIST_COMPANY',
			para: [this.user.PK]
		}
		this.companyList = await this._dsoCall(dso_company_list, 'select', false);
		if(this.companyList.length > 0){
			this.selectedCompany = this.companyList[0].PK;
		}
        //this.getListCodes();
    },

    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return this.windowHeight - 140
        },

    },

    watch: {
        selectedCompany(val) {
            if (val) {
                this.getListCodes();

            }
        }
    },
    /*----------------------------methods------------------------     */
    methods: {
        /* ------------getListCodes-------------- */
        async getListCodes() { 

            const dso_ccy_list = {
                type: 'list',
                selpro: 'sys_sel_common_code_name',
                para: ['ACAB0110']
            }
            this.ccylist = await this._dsoCall(dso_ccy_list, 'select', false)

            // const dso_nation_list = { type: 'list', selpro: 'sys_sel_common_code', para: [this.selectedCompany,  'HR0009' ] }
            // this.nationList = await this._dsoCall(dso_nation_list, 'select', false)

            // const dso_banktype_list ={ type: 'list', selpro: 'sys_sel_common_code', para: [this.selectedCompany,  'ACCR0300' ] }
            // this.bank_type_list = await this._dsoCall(dso_banktype_list, 'select', false)

            // const dso_branch_list ={ type: 'list', selpro: 'sys_sel_common_code', para: [this.selectedCompany,  'GFQC0020' ] }
            // this.branch_list = await this._dsoCall(dso_branch_list, 'select', false)

            // const dso_deposit_kind_list ={ type: 'list', selpro: 'sys_sel_common_code', para: [ this.selectedCompany, 'FUAB0020' ] }
            // this.deposit_kind_list = await this._dsoCall(dso_deposit_kind_list, 'select', false)

            // const dso_province_list ={ type: 'list', selpro: 'sys_sel_common_code', para: [this.selectedCompany,  'GFQC0021' ] }
            // this.province_list = await this._dsoCall(dso_province_list, 'select', false)

            // const dso_interest_kind_list ={ type: 'list', selpro: 'sys_sel_common_code', para: [this.selectedCompany,  'FUAB0030' ] }
            // this.interest_kind_list = await this._dsoCall(dso_interest_kind_list, 'select', false)
            // -----

            const dso_partner_list = {
                type: 'list',
                selpro: 'com_lst_partner',
                para: [this.selectedCompany]
            }
            this.partnerlist = await this._dsoCall(dso_partner_list, 'select', false)

            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            };

            const dso_bizplace_list_v2 = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V3',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList_V2 = await this._dsoCall(dso_bizplace_list_v2, 'select', false)
            if (this.bizPlaceList_V2.length > 0) {
                this.lstBizPlace_V2 = this.bizPlaceList_V2[0].PK;
            }

	    const commoncode = await this._getCommonCode2(
            	["HR0009", "ACCR0300", "GFQC0020", "FUAB0020", "GFQC0021", "FUAB0030"],
            	""
        	);

        	this.nationList = commoncode[0];
        	this.bank_type_list = commoncode[1];
        	this.branch_list = commoncode[2];
        	this.deposit_kind_list = commoncode[3];
        	this.province_list = commoncode[4];
        	this.interest_kind_list = commoncode[5];

            this.search();
        },
        /* ------------search-------------- */
        async search() {
            const dso = {
                type: 'list',
                selpro: 'ac_sel_6020020_1_tree',
                para: [this.selectedCompany, !this.searchDepoCode ? '' : this.searchDepoCode, !this.searchBankacc ? '' : this.searchBankacc, this.lstBizPlace]
            }
            const result = await this._dsoCall(dso, 'select', false)
            // console.log(result);
            // console.log(result.length);
            if (result) {
                const filtereddepo = listToTree(result, {
                    idKey: 'PK',
                    parentKey: 'ITEM',
                    childrenKey: 'childMenu'
                })
                this.treeList = [...filtereddepo]
                // this.treeList = listToTree(result, { idKey: 'PK', parentKey: 'ITEM',childrenKey: 'childMenu' })
            } else {
                this.treeList = []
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
            const dso_partner_list = {
                type: 'list',
                selpro: 'com_lst_partner',
                para: [this.selectedCompany]
            }
            this.partnerlist = await this._dsoCall(dso_partner_list, 'select', false)
            this.search();
        },
        /* ------------getSelectedNode-------------- */
        getSelectedNode() {

            if (!this.activeNodes.length) {
                this.selected_depo = ''
            } else {
                //  debugger
                this.selected_depo = {
                    ...this.activeNodes[0]
                }
                /*if(!this.showUpdateMenu) {
                  this.showUpdateMenu = true
                  this.showCreateMenu = false
                  this.showCreateFolder = false
                }*/
                //this.getManagerMenu()
                if (this.selected_depo.LEAF != "0") {
                    this.getDetail();
                } else {
                    this.selected_depo = '';
                    this.clearInput();
                }

            }

        },
        /* ------------clearInput-------------- */
        clearInput() {
            this.tac_abdepomt_pk = ''
            // this.selectedCompany = this.user.TCO_COMPANY_PK
            this.txt_account_bank = ''
            this.txt_deposit_code = ''
            this.lst_deposit_kind = ''
            this.txt_swift_code = ''
            this.lst_customer = ''
            this.txt_bank_acc_no = ''
            this.txt_bank_id = ''
            this.lst_currency = ''
            this.txt_deposit_owner = ''
            this.use_yn = 'Y'
            this.contract_date = ''
            this.expire_date = ''
            this.lst_interest_kind = ''
            this.txt_interest_rate = ''
            this.txt_spread = ''
            this.basic_interest_stand_date = ''
            this.txt_due_amount = ''
            this.txt_interest_period = ''
            this.txt_interest = ''
            this.txt_principle_amount = ''
            this.txt_remainder = ''
            this.txt_deposit_guaranty_money = ''
            this.txt_deposit_limit_amount = ''
            this.deposit_turning_date = ''
            this.txt_total_settle_count = ''
            this.first_settle_date = ''
            this.txt_settle_period = ''
            this.txt_settle_amount_each_month = ''
            this.txt_settle_period = ''
            this.lst_branch = ''
            this.lst_province = ''
            this.closing_date = ''
            this.AC_PK = ''
            this.txt_account_code = ''
            this.txt_account_nm = ''
            this.lst_bank_type = ''
            // this.lstBizPlace_V2 = this.bizPlaceList_V2[0].PK;
        },
        /* ------------getDetail-------------- */
        async getDetail() {
            this.isProcessing = true
            if (this.selected_depo.LEVEL1 !== 0) {
                const dso = {
                    type: 'control',
                    selpro: 'ac_sel_6020020_3',
                    para: [this.selected_depo.PK]
                }

                const result = await this._dsoCall(dso, 'select', false)
                if (result) {
                    // this.DATA = result;
                    const value = result
                    //console.log(value);
                    var bank_id = "";
                    const bank_id_arr = this.partnerlist.find(x => x.CODE == value.TCO_BUSPARTNER_PK);
                    if (bank_id_arr != undefined) {
                        bank_id = bank_id_arr.PARTNER_ID;
                    }
                    this.txt_account_bank = ''
                    if (bank_id != undefined && bank_id != null && bank_id != 'null') {
                        this.txt_account_bank = bank_id;
                    }
                    this.onCreateBankId()

                    this.actionType = "u",
                        this.tac_abdepomt_pk = value.PK,
                        this.selectedCompany = value.TCO_COMPANY_PK,
                        this.txt_deposit_code = value.DEPO_CD,
                        this.lst_deposit_kind = value.DEPO_KIND,
                        this.txt_swift_code = value.SWIST_CODE,
                        this.lst_customer = value.TCO_BUSPARTNER_PK,
                        this.txt_bank_acc_no = value.ACCOUNT_NO,
                        this.txt_bank_id = value.BANK_ID,
                        this.lst_currency = value.CCY,
                        this.txt_deposit_owner = value.DEPO_OWNER,
                        this.use_yn = value.USE_YN,
                        this.contract_date = value.CONTRACT_DT,
                        this.expire_date = value.EXPIRE_DT,
                        this.lst_interest_kind = value.BASINT_KIND,
                        this.txt_interest_rate = value.INT_RATE,
                        this.txt_spread = value.SPREAD,
                        this.basic_interest_stand_date = value.BASINT_STDD,
                        this.txt_due_amount = value.DUE_AMT,
                        this.txt_interest_period = value.INT_PERIOD,
                        this.txt_interest = value.INTEREST,
                        this.txt_principle_amount = value.PRINCIPAL,
                        this.txt_remainder = value.REMAINDER,
                        this.txt_deposit_guaranty_money = value.CUROP_GRT,
                        this.txt_deposit_limit_amount = value.CUROV_LITAMT,
                        this.deposit_turning_date = value.CUR_INSDT,
                        this.txt_total_settle_count = value.TOT_SETTCNT,
                        this.first_settle_date = value.FIR_SETTDT,
                        this.txt_settle_period = value.SETT_PERIOD,
                        this.txt_settle_amount_each_month = value.UNI_SETTAMT,
                        this.txt_settle_period = value.DEPO_PERIOD,
                        this.lst_branch = value.BRANCH,
                        this.lst_province = value.PROVINCE,
                        this.closing_date = value.CLOSING_DT,
                        this.AC_PK = value.TAC_ABACCTCODE_PK,
                        this.txt_account_code = value.AC_CD,
                        this.txt_account_nm = value.AC_NM,
                        this.lst_bank_type = value.BANK_TYPE,
                        this.lstBizPlace_V2 = value.TCO_BUSPLACE_PK
                }

            } else {
                this.actionType = ""
                this.clearInput()
            }
        },
        /* ------------openAccdDialog-------------- */
        openAccdDialog() {
            this.$refs.AccdDialog.dialogIsShow = true
        },
        /* ------------handleReturnData-------------- */
        handleReturnData(data) {
            // console.log(data)
            this.txt_account_code = data.AC_CD
            this.txt_account_nm = data.AC_NM
            this.AC_PK = data.PK
        },
        /* ------------addNew-------------- */
        addNew() {
            this.actionType = "i"
            this.clearInput()
            this.$refs.entryForm.resetValidation()
            this.activeNodes = []
        },
        /* ------------save-------------- */
        async save() {
            if (this.$refs.entryForm.validate()) {
                this.formIsValid = true
                this.isProcessing = true
                this.$axios.$post("dso/callproc", {
                        proc: "ac_upd_6020020_2",
                        para: [!this.actionType ? "i" : this.actionType,
                            this.tac_abdepomt_pk,
                            !this.selectedCompany ? '' : this.selectedCompany,
                            !this.txt_deposit_code ? '' : this.txt_deposit_code,
                            !this.lst_deposit_kind ? '' : this.lst_deposit_kind,
                            !this.txt_swift_code ? '' : this.txt_swift_code,
                            !this.lst_customer ? '' : this.lst_customer,
                            !this.txt_bank_acc_no ? '' : this.txt_bank_acc_no,
                            !this.txt_bank_id ? '' : this.txt_bank_id,
                            !this.lst_currency ? '' : this.lst_currency,
                            !this.txt_deposit_owner ? '' : this.txt_deposit_owner,
                            !this.use_yn ? '' : this.use_yn,
                            !this.contract_date ? '' : moment(String(this.contract_date)).format('YYYYMMDD'),
                            !this.expire_date ? '' : moment(String(this.expire_date)).format('YYYYMMDD'),
                            !this.lst_interest_kind ? '' : this.lst_interest_kind,
                            !this.txt_interest_rate ? '' : this.txt_interest_rate,
                            !this.txt_spread ? '' : this.txt_spread,
                            !this.basic_interest_stand_date ? '' : moment(String(this.basic_interest_stand_date)).format('YYYYMMDD'),
                            !this.txt_due_amount ? '' : this.txt_due_amount,
                            !this.txt_interest_period ? '' : this.txt_interest_period,
                            !this.txt_interest ? '' : this.txt_interest,
                            !this.txt_principle_amount ? '' : this.txt_principle_amount,
                            !this.txt_remainder ? '' : this.txt_remainder,
                            !this.txt_deposit_guaranty_money ? '' : this.txt_deposit_guaranty_money,
                            !this.txt_deposit_limit_amount ? '' : this.txt_deposit_limit_amount,
                            !this.deposit_turning_date ? '' : this.deposit_turning_date,
                            !this.txt_total_settle_count ? '' : this.txt_total_settle_count,
                            !this.first_settle_date ? '' : moment(String(this.first_settle_date)).format('YYYYMMDD'),
                            !this.txt_settle_period ? '' : this.txt_settle_period,
                            !this.txt_settle_amount_each_month ? '' : this.txt_settle_amount_each_month,
                            !this.txt_settle_period ? '' : this.txt_settle_period,
                            !this.lst_branch ? '' : this.lst_branch,
                            !this.lst_province ? '' : this.lst_province,
                            !this.closing_date ? '' : moment(String(this.closing_date)).format('YYYYMMDD'),
                            !this.AC_PK ? '' : this.AC_PK,
                            !this.txt_account_code ? '' : this.txt_account_code,
                            !this.txt_account_nm ? '' : this.txt_account_nm,
                            !this.lst_bank_type ? '' : this.lst_bank_type,
                            !this.lstBizPlace_V2 ? '' : this.lstBizPlace_V2,
                        ]
                    })
                    .then((res) => {
                        if (res.data) {
                            this.isProcessing = false
                            this.showNotification('success', this.$t('modify_success', 'common'), '')
                            this.search()
                        } else {
                            // console.log(res.data)
                            this.isProcessing = false
                            this.showNotification('danger', this.$t('modify_failed', 'common'), res.message)
                        }
                    })
                    .catch((e) => {
                        this.isProcessing = false
                        this.showNotification('danger', this.$t('error_occurs', 'common'), e.message)
                    })
            } else {
                this.formIsValid = false
            }
        },
        /* ------------formatDate-------------- */
        formatDate(date) {
            if (!date) return null
            return moment(date).format(this.curLang.DATE_FORMAT.toUpperCase())
        },
        /* ------------openDeleteDialog-------------- */
        openDeleteDialog() {
            if (!this.tac_abdepomt_pk) {
                return this.showNotification('danger', this.$t('alert', 'common'), this.$t('please_choose_a_node_first'))
            }
            this.$refs.deleteDialog.dialogIsShow = true
            this.deleteProps = {
                proc: "ac_upd_6020020_2",
                para: ['d', this.tac_abdepomt_pk,
                    '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''
                ],
                arrayName: 'treeList'
            }
        },
        /* ------------removeDeletedItem-------------- */
        removeDeletedItem(deletedItemPK, arrayName) {
            if (deletedItemPK && arrayName) {
                findValueDeep(
                    this[arrayName],
                    (value, index, parent) => {
                        if (value && value.PK === deletedItemPK) {
                            if (parent.children) {
                                parent.children.splice(index, 1)
                            } else {
                                parent.splice(index, 1)
                            }
                        }
                    }, {
                        childrenPath: 'children'
                    }
                )
                this.clearInput()
                this.selectedCompany = this.user.TCO_COMPANY_PK
                this.search()
            }
        },

        /*----------------------------------------------*/
        onCreateBankId() {
            this.txt_bank_id = this.txt_account_bank + " " + this.lst_currency + " " + this.txt_bank_acc_no
        },

        async getPartnerID() {
            // console.log('vng-154-dvg^_^: > file: 6020020.vue > line 813 > partnerlist > partnerlist', this.partnerlist);
            // this.txt_account_bank = this.partnerlist.find(x=>x.pk == this.lst_customer)
            // console.log('vng-154-dvg^_^: > file: 6020020.vue > line 815 > getPartnerID > this.partnerlist.find(x=>x.pk == this.lst_customer)', this.partnerlist.find(x => x.CODE == this.lst_customer).PARTNER_ID);
             var bank_id = "";
             const bank_id_arr = this.partnerlist.find(x => x.CODE == this.lst_customer);
                    if (bank_id_arr != undefined) {
                         bank_id = bank_id_arr.PARTNER_ID;
                    }
            this.txt_account_bank = ''
            if (bank_id != undefined && bank_id != null && bank_id != 'null') {
                this.txt_account_bank = bank_id;
            }
            this.onCreateBankId()
            // this.$axios.$post("dso/callproc", {
            //         proc: "AC_PRO_6020020_DEPO_GET_ID",
            //         para: [this.lst_customer]
            //     })
            //     .then((res) => {
            //         if (res.data) {
            //             const value = res.data[0]
            //             console.log('vng-154-dvg^_^: > file: 6020020.vue > line 820 > .then > value', value);
            //             this.txt_account_bank = value.PARTNER_ID;

            //             this.onCreateBankId()
            //         }
            //     })
            //     .catch((e) => {
            //         this.showNotification('danger', this.$t('error_occurs', 'common'), e.message)
            //     })
            //     .then(() => {
            //         this.isProcessing = false
            //     })
        },
        async exportReport() {
            let report_path = "report/60/20/rpt_6020020.xlsx";
            let hiddenCols = [];
            let excel = [];
            //setup allow col
            excel = [{
                sheet: 1,
                insertRange: [{
                        range: "A1:E3",
                        proc: "ac_rpt_6020020_m",
                        params: [this.selectedCompany, this.lstBizPlace_V2]
                    }, //header
                ],
                insertRows: [{
                    //sequence: "break",
                    startRow: 8,
                    proc: "ac_rpt_6020020",
                    params: [this.selectedCompany, this.lstBizPlace_V2],
                    dateColumns: [],
                    stringColumns: ["ACCOUNT_NO", "BANK_NM", "CCY", "BANK_ID"],

                    /* total: [
                        {   column: "ACCOUNT_NO", isDisplay: true, type: "SUM", text: this.$t("excel_total_record") , isMerge: false, merge: { from: 2, to: 8 }    }, //"Total $[0]: $[1] record(s) "
                        {   column: null, isDisplay: true, type: "SUM", text: this.$t("excel_grand_record"), isMerge: true, isGrandTotal: true , font: {  size: 18, bold: true } , merge: { from: 1, to: 8 }  }, //"Grand total: $[1] record(s) "
                      ]*/

                }],
                hideColumns: hiddenCols
            }, ];
            if (!report_path) {
                this.salaryStatus = this.$t("template_not_available");
                return;
            }

            const res = await this.$axios.$get('/dso/makereport', {
                responseType: "blob",
                params: {
                    template: report_path,
                    excel: JSON.stringify(excel)
                }
            });
            if (res && res.size > 0) {

                let blob = new Blob([res], {
                    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                });
                let url = window.URL.createObjectURL(blob);
                window.open(url);
                this.salaryStatus = this.$t("complete");
            } else {
                //this.showNotification( "danger", this.$t("fail_to_export_report"),  "",  4000 );
                this.salaryStatus = this.$t("fail_to_export_report");
            }
        },

    }

}
</script>
