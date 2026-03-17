<template>
    <v-container fluid class="px-0 pt-0 font-weight-bold">
        <v-row no-gutters>
            <v-col cols="12" lg="3" class="py-1 px-1">
                <HROrg :lstData="orgList" v-model="selectedOrg"  @orgchanged="orgchanged"></HROrg>
            </v-col>
            <v-col cols="12" lg="3" class="py-1 px-1">
                <BaseDatePicker null v-model="selectedMonth" outlined month today :label="$t('work_mon')" class="px-0"></BaseDatePicker>
            </v-col>
            <v-col cols="12" lg="3">
                <v-row no-gutters>
                    <v-col lg="6" class="py-1 px-1">
                        <BaseDatePicker null v-model="selectedFromDate" outlined start :label="$t('from_date')" class="px-0"></BaseDatePicker>
                    </v-col>
                    <v-col lg="6" class="py-1 px-1">
                        <BaseDatePicker null v-model="selectedToDate" outlined end :label="$t('to_date')" class="px-0"></BaseDatePicker>
                    </v-col>
                </v-row>
            </v-col>
            <v-col cols="12" lg="3" class="py-1 px-1">
                <v-row no-gutters>
                    <v-spacer></v-spacer>
                        <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')" @onclick="onSearch" />
                        <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')"    @onclick="onSave" />
                        <BaseButton btn_type="default" icon_type="excel" :btn_text="$t('excel')"    @onclick="onPrint" />
                    </v-row>
            </v-col>
        </v-row>
        <v-row no-gutters>
            <v-col cols="12">
                <BaseGridView ref='idGrid' :headertype="1"
                    :editable="true" :multiselect='true'
                    :height="limitHeight"
                    :header="header1"
                ></BaseGridView>
            </v-col>
        </v-row>
                    
       
    </v-container>
</template>

<script>

      import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
    import HROrg from '@/components/part/10/controls/hr_organization.vue';
    import moment from "moment";
    import Swal from 'sweetalert2/dist/sweetalert2.js'
    import 'sweetalert2/src/sweetalert2.scss'


    export default {
        layout: 'default',
        middleware: 'user',

        components: {
            'employee-dialog': EmployeeDialog,
            HROrg,
        },

        data: () => ({
            header1: [],
            selectedCompany: null,

            companyList: [],

            orgList: [],
            selectedOrg: null,
            selectedMonth: '',
            selectedFromDate:'',
            selectedToDate:'',
            
            dso: {
                type: 'grid',
                selpro: 'hr_sel_1080000_max_OT',
                updpro: 'hr_upd_1080000_max_OT',
                elname:[
                "_rowstatus",  "ORG_NM", "FROM_DT", "TO_DT" ,"D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9", "D10", "D11"
                , "D12", "D13", "D14", "D15", "D16", "D17", "D18", "D19", "D20", "D21"
                , "D22", "D23", "D24", "D25", "D26", "D27", "D28", "D29", "D30", "D31"
                ]
            }



        }),

        computed:
        {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() { return this.windowHeight - 300 },

        },

        created() {

            this.createHeader();
        },
        mounted() {
            // this.getCompanyList();
            this.getOrgList();

        },

        watch: {
            selectedMonth(val){
                if (val) {
                    this.selectedFromDate = moment(this.selectedMonth+"01", 'YYYYMMDD').startOf('month').format('YYYYMMDD');
                    this.selectedToDate   = moment(this.selectedMonth+"01", 'YYYYMMDD').endOf('month').format('YYYYMMDD');
                }

            }
        },

        methods: {

            async prepareCommonData() {
                this.createHeader();
            },
            async getCompany() {
                const dso = {
                    type: 'list',
                    selpro: 'SYS_SEL_LIST_COMPANY',
                    para: [this.user.PK]
                }
                const result = await this._dsoCall(dso, 'select', false)
                if (result) {
                    this.companyList = result;
                } else {
                    this.companyList = []
                }
            },

            async createHeader() {
           
                this.header1 = [
                    { title:  ("tco_org_pk"), field: "ORG_NM", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.orgList }, width: 200 },
                    { title:  ("from_date"), field: "FROM_DT", editable: true, type: "date", hidden: true },
                    { title:  ("to_date"), field: "TO_DT", editable: true, type: "date", hidden: true }
                ];

                let startDate = moment(String(this.selectedFromDate), "YYYYMMDD");
                let endDate = (moment(String(this.selectedToDate), "YYYYMMDD")).add(1, 'days');
                let i = 1;

                for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
                    this.header1.push({ title: d.date() + "", field: "D" + i, editable: true, type: "number", alignment: "center", width: 50, format:"###,###,###.##"});
                    console.log('D'+i);
                    i++;
                    
                } 
                for (let k = i; k <=31; k++) {
                    this.header1.push({ title: k + "", field: "D" + k, editable: true, type: "number", alignment: "center", width: 50, format:"###,###,###.##", hidden: true });
                }

                
            },

            async getOrgList() {

                this.orgList = await this._getOrgByUser(this.user.PK);
                this.selectedOrg = this.orgList[0].PK;
            },

            async orgchanged(org_pk, org) {
               // console.log("123",org);
                if (this.selectedCompany != org["TCO_COMPANY_PK"]) {
                    this.selectedCompany = org["TCO_COMPANY_PK"];
                    this.prepareCommonData();
                    
                }
            },

            async onSearch(){
                this.dso.para = [this.selectedOrg , this.selectedFromDate, this.selectedToDate]
                this.$refs.idGrid.onSearch(this.dso);
                this.createHeader();
            },
            
            async onSave(){
                this.dso.para = [this.selectedOrg , this.selectedFromDate, this.selectedToDate]
                this.$refs.idGrid.onSave(this.dso);
            },

            async onPrint(){},
        }

    }



</script>
