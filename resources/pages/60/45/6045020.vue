<template>
<v-container fluid class="px-0 pt-0">
    <v-row>
        <v-col cols="12">
            <v-card>
                <v-container fluid class="pt-0">
                    <v-row dense class="pa-1">
                        <v-col cols="3">
                            <BaseSelect :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="onChangeCompany" />
                        </v-col>
                        <v-col cols="1">
                            <BaseDatePicker v-model="month" month default :label="$t('month')"></BaseDatePicker>
                        </v-col>
                        <v-col cols="3">
                            <BaseInput :label="$t('acc_code')" v-model="txtAccCD_NM" @dblClick="openAccountDialog">
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog">mdi-window-restore</v-icon>
                                        </template>
                                    </v-tooltip>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="txtAccCD_NM = '', txtAccountCode = '', txtAccountName = '' ">mdi-eraser</v-icon>
                                        </template>
                                    </v-tooltip>
                                </template>
                            </BaseInput>
                        </v-col>
                        <v-spacer />
                        <div class='d-flex'>
                            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="search" />
                            <BaseButton icon_type="new" :btn_text="$t('addnew')" @onclick="addNew" />
                            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="markDeleteItems" />
                            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="save" />
                            <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="print" />
                        </div>
                    </v-row>
                    <v-row dense>
                        <v-col cols="3">
                            <BaseSelect :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" />
                        </v-col>
                        <v-col cols="1">
                            <BaseSelect :label="$t('account_type')" v-model="selectedAccountType" :lstData="accountTypeList" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="3">
                            <BaseInput :label="$t('partner_id')" v-model="txtPartnerCD_NM" @dblClick="openPartnerDialog">
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="openPartnerDialog">mdi-window-restore</v-icon>
                                        </template>
                                    </v-tooltip>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="txtPartnerCD_NM = '', txtPartnerID = '', txtPartnerName = '' ">mdi-eraser</v-icon>
                                        </template>
                                    </v-tooltip>
                                </template>
                            </BaseInput>
                        </v-col>
                        <v-col />
                        <v-col cols="3">
                            <GwImportExcelFile :label="$t('import_opening_balance')" :impTempFile="imp_template_file" :impProc="imp_store_prod" :impStartRow="4" :impEndCol="impEndCol" :impAddParam="[this.month.replace('-', ''), selectedCompany, lstBizPlace]" @onAfterImport="onAfterImport"></GwImportExcelFile>
                        </v-col>
                    </v-row>
                </v-container>
            </v-card>
        </v-col>
    </v-row>

    <v-row>
        <v-col md="4" cols="4" class="align-self-center">
            <v-btn-toggle dense mandatory :color="currentTheme" v-model="selectedTab">
                <v-btn value="tabAccount">{{ $t("account_code") }}</v-btn>
                <v-btn value="tabCustomer">{{ $t("customer") }}</v-btn>
                <!--- <v-btn value="tabEmployee">{{ $t("employee") }}</v-btn> --->
                <v-btn value="tabBank">{{ $t("bank") }}</v-btn>
                <!-- <v-btn value="tabPL">{{ $t("pl") }}</v-btn>-->
            </v-btn-toggle>
        </v-col>
    </v-row>
    <v-row no-gutters>
        <v-col>
            <keep-alive>
                <component :is="selectedTab" :ref="selectedTab" :searchParams="searchData" :selectedCompany="selectedCompany"></component>
            </keep-alive>
        </v-col>
    </v-row>
    <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount"></account-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner" :AcntType="true"  :companyPK="selectedCompany"></partner-dialog>
    <AttachmentsDialog ref="refAttachments" table_name="TSH_MATCHING_SAMPLE_FILE" :master_table_pk="0" />
</v-container>
</template>

<script>
import GwImportExcelFile from '@/components/control/GwImportExcelFile.vue';
export default {
    layout: "default",
    middleware: "user",

    components: {
        accountDialog: () => import("@/components/dialog/AccountDialog"),
        partnerDialog: () => import("@/components/dialog/PartnerDialog"),
        tabAccount: () => import("@/components/part/60/45/6045020_account"),
        tabCustomer: () => import("@/components/part//60/45/6045020_customer"),
        tabEmployee: () => import("@/components/part//60/45/6045020_employee"),
        tabBank: () => import("@/components/part//60/45/6045020_bank"),
        tabPL: () => import("@/components/part//60/45/6045020_pl"),
        AttachmentsDialog: () => import("@/components/dialog/AttachmentsDialog"),
        GwImportExcelFile
    },

    data: () => ({
        selectedTab: undefined,
        selectedCompany: "",
        txtAccountCode: "",
        txtAccountName: "",
        txtAccountCcy: "",
        txtAccCD_NM: "",
        txtPartnerID: "",
        txtPartnerName: "",
        txtPartnerCD_NM: "",
        companyList: [],
        inputSearch: "",
        searchType: "OBJ_ID",
        searchData: {
            value: "",
            type: "",

        },
        month: "",
        menu: false,
        modal: false,
        selectedAccountType: "Y",
        txtBookCCY: "",
        bizPlaceList: [],
        lstBizPlace: "",
        accountTypeList: [],
        selectedAccountType: "",
        imp_validate: "",
        impEndCol: 7,
        imp_template_file: 'report/60/45/imp_6045020_OPENING_ACCOUNT.xlsx',
        imp_store_prod: 'AC_IMP_6045020_OP_ACC_NOCACHE',
    }),
    async created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        const commoncode = await this._getCommonCode2(
            ["ACBG0040", "ACJS0060"],
            ''
        );
        const result = commoncode[0];
        result.forEach(e => {
            if (e.DEF_YN == "Y") {
                this.txtBookCCY = e.CODE;
            }
        });
        this.accountTypeList = commoncode[1];
        this.selectedAccountType = this.accountTypeList[0].CODE;
    },
    watch: {
        selectedTab(val) {
            if (val == "tabAccount") {
                this.impEndCol = 7;
                this.imp_template_file = 'report/60/45/imp_6045020_OPENING_ACCOUNT.xlsx';
                this.imp_store_prod = 'AC_IMP_6045020_OP_ACC_NOCACHE';
            }
            if (val == "tabCustomer") {
                this.impEndCol = 9;
                this.imp_template_file = 'report/60/45/imp_6045020_OPENING_CUSTOMER.xlsx';
                this.imp_store_prod = 'AC_IMP_6045020_OP_CUST_NOCACHE';
            }
            if (val == "tabBank") {
                this.impEndCol = 9;
                this.imp_template_file = 'report/60/45/imp_6045020_OPENING_BANK.xlsx';
                this.imp_store_prod = 'AC_IMP_6045020_OP_BANK_NOCACHE';
            }
        }
    },
    mounted() {
        this.getCompanyList();
        const seft = this;
        document.addEventListener("paste", function (event) {
            var clipText = event.clipboardData.getData("Text");
            //console.log(clipText);
            seft.PasteRow(event);
        });
    },
    computed: {
        // accountTypeList() {
        //   return [
        //     { PK: "Y", TEXT: this.$t("posting") },
        //     { PK: "N", TEXT: this.$t("summary") },
        //     { PK: "%", TEXT: this.$t("select_all") }
        //   ];
        // },
        user() {
            return this.$store.getters["auth/user"];
        }
    },

    methods: {
        PasteRow(evt) {
            let paras = {
                TCO_COMPANY_PK: this.selectedCompany,
                STD_YM: this.month.replace("-", "")
            };
            this.$refs[this.selectedTab].PasteRow(paras, evt);
        },
        openAccountDialog() {
            this.$refs.accountDialog.dialogIsShow = true;
        },
        openPartnerDialog() {
            this.$refs.partnerDialog.dialogIsShow = true;
        },
        mappingAccount(item) {
            this.txtAccountCode = item.AC_CD;
            this.txtAccountName = item.AC_NM;
            this.txtAccCD_NM = item.AC_CD + ' - ' + item.AC_NM;
            this.txtAccountCcy = item.CCY;
        },
        mappingPartner(item) {
            this.txtPartnerID = item.PARTNER_ID;
            this.txtPartnerName = item.PARTNER_NAME;
            this.txtPartnerCD_NM = item.PARTNER_ID + ' - ' + item.PARTNER_NAME;
        },
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY",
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
        },
        getSearchParas() {
            let paras = [];
            if (this.selectedTab === "tabAccount") {
                paras = [
                    this.selectedCompany,
                    this.txtAccountCode,
                    this.month.replace("-", ""),
                    this.selectedAccountType,
                    this.lstBizPlace
                ];
            } else {
                paras = [
                    this.selectedCompany,
                    this.txtPartnerID,
                    this.txtAccountCode,
                    this.selectedAccountType,
                    this.month.replace("-", ""),
                    this.lstBizPlace
                ];
            }
            return paras;
        },
        search() {
            let paras = this.getSearchParas();

            this.$refs[this.selectedTab].search(paras);
        },
        addNew() {
            let defaultParas = {
                TCO_COMPANY_PK: this.selectedCompany,
                STD_YM: this.month.replace("-", ""),
                AC_CD_MST: this.txtAccountCode,
                AC_NM_MST: this.txtAccountName,
                AC_CCY_MST: this.txtAccountCcy,
                BOOK_CCY: this.txtBookCCY,
                TCO_BUSPLACE_PK: this.lstBizPlace
            };
            this.$refs[this.selectedTab].addNew(defaultParas);
        },
        markDeleteItems() {
            this.$refs[this.selectedTab].markDeleteItems();
        },
        async save() {
            let paras = this.getSearchParas();
            this.$refs[this.selectedTab].save(paras);
            let tab = 0;
            //p_type[ 0:tac_hgmmbal, 1: tac_hgcustmmbal, 2:tac_hgempmmbal, 3:tac_hgdepommbal, 4: tac_hgplmmbal]
            if (this.selectedTab == "tabAccount") {
                tab = 0;
            } else if (this.selectedTab == "tabCustomer") {
                tab = 1;
            }
            /*else if (this.selectedTab == "tabEmployee") {
                   tab = 2;
                 } */
            else if (this.selectedTab == "tabBank") {
                tab = 3;
            }
            /*else if (this.selectedTab == "tabPL") {
                   tab = 4;
                 }*/

            const dso = {
                type: "process",
                updpro: "ac_pro_6045020_upper_acc",
                para: [this.selectedCompany, this.month.replace("-", ""), tab, this.lstBizPlace]
            };
            //const result = await this._dsoCall(dso, "process", false);
            // setTimeout(() => {
            //     this.search();
            // }, 1000);

            //console.log(result); 
        },
        print() {},
        onAfterImport(obj) {
            this.search()
        }
    }
};
</script>
