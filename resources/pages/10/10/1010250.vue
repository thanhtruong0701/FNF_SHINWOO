<template>
<v-container fluid class="px-0 pt-0 font-weight-bold">
    <v-row no-gutters>
        <v-col cols="12">
            <hr-basic-filter :buttons='button' :isProcess="isProcessing" @onsearch="onSearch" @onsave="onSave" @orgchanged="orgchanged" @onReport2="onReport" :menu_cd="'1010250'" :tab_id="'EMPLOYEEADDRESS'">
            </hr-basic-filter>
            <v-row no-gutters class="px-2 py-1">
                <v-col cols="3" class="px-1">
                    <BaseSelect :outlined="true" null item-value="PK" item-text="TEXT" :label="$t('Work group')" :lstData="wgList" v-model="selectedWGroup"></BaseSelect>
                </v-col>
                <v-col cols="3">
                    <v-row no-gutters>
                        <v-col cols="6" class="px-1">
                            <BaseDatePicker null v-model="selectedJoinFrom" outlined :label="$t('join_from')"></BaseDatePicker>
                        </v-col>
                        <v-col cols="6">
                            <BaseDatePicker null v-model="selectedJoinTo" outlined :label="$t('join_to')"></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col>
                <v-col cols="3">
                    <v-row no-gutters>
                        <v-col cols="6" class="px-1">
                            <BaseDatePicker null v-model="selectedFromContract" outlined :label="$t('contract_from')"></BaseDatePicker>
                        </v-col>
                        <v-col cols="6" class="px-1">
                            <BaseDatePicker null v-model="selectedToContract" outlined :label="$t('contract_to')"></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col>
                <v-col cols="2" class="px-1">
                    <BaseSelect :outlined="true" null item-value="CODE" item-text="NAME" :label="$t('reset')" :lstData="ResetList" v-model="selectedReset"></BaseSelect>
                </v-col>
                <v-col cols="1">
                    <BaseButton btn_type="icon" icon_type="reset" :btn_text="$t('reset')" @onclick="onClear" />
                </v-col>
            </v-row>
            <v-row no-gutters>
                <BaseGridView :headertype="1" ref='idGrid' :editable="true" :height="limitHeight" :header="header" :id="'idGrid'" @cellDblClick="onShowPopup"></BaseGridView>
            </v-row>
        </v-col>
    </v-row>
    <hr-per-district ref="popupPerDist" :employee="selectedRow" @callBackData="callBackPerDist"></hr-per-district>
    <hr-per-add-ward ref="popupPerAddrWard" :employee="selectedRow" @callBackData="callBackPerAddWard"></hr-per-add-ward>
    <hr-tem-add-district ref="popupTemAddDist" :employee="selectedRow" @callBackData="callBackTemAddDistrict"></hr-tem-add-district>
    <hr-tem-add-ward ref="popupTemAddWard" :employee="selectedRow" @callBackData="callBackTemAddWard"></hr-tem-add-ward>
    <hr-birth-district ref="popupBirthDist" :employee="selectedRow" @callBackData="callBackBirthDistrict"></hr-birth-district>
    <hr-birth-ward ref="popupBirthWard" :employee="selectedRow" @callBackData="callBackBirthWard"></hr-birth-ward>
</v-container>
</template>

<script>
import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter';
import HRPerDistrict from '@/components/part/10/10/1010250_per_district';
import HRPerAddWard from '@/components/part/10/10/1010250_per_add_ward';
import HRTemAddDistrict from '@/components/part/10/10/1010250_tem_add_dist';
import HRTemAddWard from '@/components/part/10/10/1010250_tem_add_ward';
import HRBirthDistrict from '@/components/part/10/10/1010250_birth_dist';
import HRBirthWard from '@/components/part/10/10/1010250_birth_ward';
export default {
    layout: 'default',
    middleware: 'user',

    components: {
        'hr-basic-filter': HRBasicFilter,
        'hr-per-district': HRPerDistrict,
        'hr-per-add-ward': HRPerAddWard,
        'hr-tem-add-district': HRTemAddDistrict,
        'hr-tem-add-ward': HRTemAddWard,
        'hr-birth-district': HRBirthDistrict,
        'hr-birth-ward': HRBirthWard
    },

    data: () =>
        ({
            selectedCompany: null,
            selectedWGroup: 'ALL',
            selectedJoinFrom: null,
            selectedJoinTo: null,
            selectedFromContract: null,
            selectedToContract: null,
            selectedReset: 'ALL',
            selectedRow: {},
            selectedReport:null,
            wgList: [],
            ResetList: [],
            button: ['search', 'save'],
            header: [],
            perProvinceList: [],
            curaddrcityList: [],
            birthAddCityList: [],
            dso: {
                type: 'grid',
                selpro: 'HR_SEL_1010250_EMPADDRESS',
                updpro: 'HR_UPD_1010250_EMPADDRESS',
                elname: [
                    "_rowstatus", "PERMANENT_ADDR", "PER_ADDR_CITY", "CODE_PER_DIS", "PER_ADDR_DISTRICT", "CODE_PER_WARD", "PER_ADDR_WARD", "PER_ADDR_NO", "PRESENT_ADDR", "CUR_ADDR_CITY", "CODE_TEMP_DIS", "CUR_ADDR_DISTRICT", "CODE_TEM_WARD", "CUR_ADDR_WARD", "CUR_ADDR_NO", "PLACE_BIRTH_ADDR", "BIRTH_ADDR_CITY", "CODE_BIRTH_DIS", "BIRTH_ADDR_DISTRICT", "CODE_BIRTH_WARD", "BIRTH_ADDR_WARD", "BIRTH_ADDR_NO", "PK"
                ],
            }
            ,reportjs: null,
        }),

    async created() {
        this.selectedCompany = await this.user.TCO_COMPANY_PK;
        var listCommonCode = await this._getCommonCode2(["HR0203"], this.selectedCompany);
        this.perProvinceList = listCommonCode[0];
        this.curaddrcityList = listCommonCode[0];
        this.birthAddCityList = listCommonCode[0];

        this.reportjs = require("./js/1010250.js");
        if (!!this.reportjs) {
            Object.assign(this, this.reportjs.default);
        }
        this.createHeader();
    },

    watch: {

    },

    computed: {
        user: function () {
            return this.$store.getters["auth/user"];

        },
        limitHeight() {
            return 380
        },

    },

    methods: {

        async createHeader() {
            this.prepareCommonData();
        },

        async prepareCommonData() {
            this.ResetList = [{
                    CODE: 'ALL',
                    NAME: this.$t("Reset All")
                },
                {
                    CODE: 'CUR_ADDR_CITY',
                    NAME: this.$t("Tem Province")
                },
                {
                    CODE: 'CUR_ADDR_DISTRICT',
                    NAME: this.$t("Tem District")
                },
                {
                    CODE: 'CUR_ADDR_WARD',
                    NAME: this.$t("Tem Ward")
                },
                {
                    CODE: 'CUR_ADDR_NO',
                    NAME: this.$t("Tem No")
                },
                {
                    CODE: 'PER_ADDR_CITY',
                    NAME: this.$t("Per Province")
                },
                {
                    CODE: 'PER_ADDR_DISTRICT',
                    NAME: this.$t("Per District")
                },
                {
                    CODE: 'PER_ADDR_WARD',
                    NAME: this.$t("Per Ward")
                },
                {
                    CODE: 'PER_ADDR_NO',
                    NAME: this.$t("Per No")
                },
                {
                    CODE: 'BIRTH_ADDR_CITY',
                    NAME: this.$t("Birth Province")
                },
                {
                    CODE: 'BIRTH_ADDR_DISTRICT',
                    NAME: this.$t("Birth District")
                },
                {
                    CODE: 'BIRTH_ADDR_WARD',
                    NAME: this.$t("Birth Ward")
                },
                {
                    CODE: 'BIRTH_ADDR_NO',
                    NAME: this.$t("Birth No")
                },
                {
                    CODE: 'PLACE_BIRTH_ADDR',
                    NAME: this.$t("Birth Place Address")
                },
                {
                    CODE: 'PRESENT_ADDR',
                    NAME: this.$t("Present Address")
                },
                {
                    CODE: 'PERMANENT_ADDR',
                    NAME: this.$t("Permanent Address")
                },
            ];
            this.orgchanged();
        },

        async orgchanged() {
            this.wgList = await this._getWorkGroup(this.selectedCompany);
            this.wgList.unshift({
                PK: "ALL",
                TEXT: this.$t("select_all")
            });
            this.header = [{
                    title: ("Organization"),
                    field: "ORG_NM",
                    type: "",
                    editable: false,
                    width: 200
                },
                {
                    title: ("Emp_id"),
                    field: "EMP_ID",
                    type: "",
                    editable: false,
                    alignment: "center",
                    width: 100
                },
                {
                    title: ("Full_Name"),
                    field: "FULL_NAME",
                    type: "",
                    editable: true,
                    width: 150
                },
                {
                    title: ("Join_Date"),
                    field: "JOIN_DT",
                    type: "date",
                    editable: false,
                    alignment: "center",
                    width: 100
                },
                {
                    title: ("Permanent_Address"),
                    field: "PERMANENT_ADDR",
                    editable: true,
                    type: "text",
                    width: 250
                },
                {
                    title: ("Per_Province"),
                    field: "PER_ADDR_CITY",
                    editable: true,
                    width: 150,
                    type: "list",
                    datasource: {
                        KEY: 'CODE',
                        VALUE: 'NAME',
                        data: this.perProvinceList
                    },
                },
                {
                    title: ("_Code_Per_District"),
                    field: "CODE_PER_DIS",
                    type: "",
                    hidden: true,
                    width: 150
                },
                {
                    title: ("Per_District"),
                    field: "PER_ADDR_DISTRICT",
                    type: "popup",
                    editable: true,
                    width: 150
                },
                {
                    title: ("_code_Per_Ward"),
                    field: "CODE_PER_WARD",
                    type: "",
                    hidden: true,
                    width: 100
                },
                {
                    title: ("Per_Ward"),
                    field: "PER_ADDR_WARD",
                    type: "popup",
                    editable: true,
                    width: 150
                },
                {
                    title: ("Per_No"),
                    field: "PER_ADDR_NO",
                    type: "text",
                    editable: true,
                    width: 150
                },
                {
                    title: ("Temporary_Address"),
                    field: "PRESENT_ADDR",
                    type: "text",
                    editable: true,
                    width: 250
                },
                {
                    title: ("Tem_Province"),
                    field: "CUR_ADDR_CITY",
                    type: "list",
                    width: 150,
                    editable: true,
                    datasource: {
                        KEY: 'CODE',
                        VALUE: 'NAME',
                        data: this.curaddrcityList
                    },
                },
                {
                    title: ("_code_Tem_District"),
                    field: "CODE_TEMP_DIS",
                    type: "",
                    hidden: true,
                    width: 100
                },
                {
                    title: ("Tem_District"),
                    field: "CUR_ADDR_DISTRICT",
                    type: "popup",
                    editable: true,
                    width: 150
                },
                {
                    title: ("_code_Tem_Ward"),
                    field: "CODE_TEM_WARD",
                    type: "",
                    hidden: true,
                    width: 100
                },
                {
                    title: ("Tem_Ward"),
                    field: "CUR_ADDR_WARD",
                    type: "popup",
                    width: 150
                },
                {
                    title: ("Tem_No"),
                    field: "CUR_ADDR_NO",
                    type: "text",
                    editable: true,
                    width: 150
                },
                {
                    title: ("Birth_Place_Address"),
                    field: "PLACE_BIRTH_ADDR",
                    type: "text",
                    editable: true,
                    width: 250
                },
                {
                    title: ("Birth_Province"),
                    field: "BIRTH_ADDR_CITY",
                    type: "list",
                    width: 150,
                    editable: true,
                    datasource: {
                        KEY: 'CODE',
                        VALUE: 'NAME',
                        data: this.birthAddCityList
                    },
                },
                {
                    title: ("_code_Birth_District"),
                    field: "CODE_BIRTH_DIS",
                    type: "",
                    hidden: true,
                    width: 100
                },
                {
                    title: ("Birth_District"),
                    field: "BIRTH_ADDR_DISTRICT",
                    type: "popup",
                    editable: true,
                    width: 150
                },
                {
                    title: ("_code_Birth_Ward"),
                    field: "CODE_BIRTH_WARD",
                    type: "",
                    hidden: true,
                    width: 100
                },
                {
                    title: ("Birth_Ward"),
                    field: "BIRTH_ADDR_WARD",
                    type: "popup",
                    editable: true,
                    width: 150
                },
                {
                    title: ("Birth_No"),
                    field: "BIRTH_ADDR_NO",
                    type: "text",
                    editable: true,
                    width: 150
                },
                {
                    title: ("_emp_pk"),
                    field: "PK",
                    type: "",
                    hidden: true,
                    width: 100
                },
            ];
        },

        getParameters(p_search) {
            let pa = [...p_search];
            pa.push(this.selectedWGroup);
            pa.push(this.selectedJoinFrom);
            pa.push(this.selectedJoinTo);
            pa.push(this.selectedFromContract);
            pa.push(this.selectedToContract);

            return pa;
        },

        async onSearch(p_search) {
            this.dso.para = this.getParameters(p_search);
            await this.$refs.idGrid.onSearch(this.dso);
        },
        async onSave(p_search) {
            this.dso.para = this.getParameters(p_search);
            this.$refs.idGrid.onSave(this.dso);

        },

        async onReset() {
            
        },

        async onReport(reportInfo, p_search) {
            await this.print(this, reportInfo, p_search);
        },

        onShowPopup(data) {
            this.selectedRow = data.data;

            if (data.column.datafield === 'PER_ADDR_DISTRICT') {
                this.$refs.popupPerDist.dialogIsShow = true;
            } else if (data.column.datafield === 'PER_ADDR_WARD') {
                this.$refs.popupPerAddrWard.dialogIsShow = true;
            } else if (data.column.datafield === 'CUR_ADDR_DISTRICT') {
                this.$refs.popupTemAddDist.dialogIsShow = true;
            } else if (data.column.datafield === 'CUR_ADDR_WARD') {
                this.$refs.popupTemAddWard.dialogIsShow = true;
            } else if (data.column.datafield === 'BIRTH_ADDR_DISTRICT') {
                this.$refs.popupBirthDist.dialogIsShow = true;
            } else if (data.column.datafield === 'BIRTH_ADDR_WARD') {
                this.$refs.popupBirthWard.dialogIsShow = true;
            }
        },

        callBackPerDist(data) {
            this.$refs.idGrid.setCellSelected('PER_ADDR_DISTRICT', data.CODE_NM);
        },

        callBackPerAddWard(data) {
            this.$refs.idGrid.setCellSelected('PER_ADDR_WARD', data.CODE_NM);
        },

        callBackTemAddDistrict(data) {
            this.$refs.idGrid.setCellSelected('CUR_ADDR_DISTRICT', data.CODE_NM);
        },

        callBackTemAddWard(data) {
            this.$refs.idGrid.setCellSelected('CUR_ADDR_WARD', data.CODE_NM);
        },
        callBackBirthDistrict(data) {
            this.$refs.idGrid.setCellSelected('BIRTH_ADDR_DISTRICT', data.CODE_NM);
        },
        callBackBirthWard(data) {
            this.$refs.idGrid.setCellSelected('BIRTH_ADDR_WARD', data.CODE_NM);
        },

        onClear() {
            // console.log();
            if (this.selectedReset === 'ALL') {
                for (let i = 1; i < this.ResetList.length; i++) {
                    this.$refs.idGrid.onSet(this.ResetList[i].CODE + "_NM", "");
                    this.$refs.idGrid.onSet(this.ResetList[i].CODE, "");

                }
            } else {
                this.$refs.idGrid.onSet(this.selectedReset + "_NM", "");
                this.$refs.idGrid.onSet(this.selectedReset, "");
            }

        },

    },
}
</script>
