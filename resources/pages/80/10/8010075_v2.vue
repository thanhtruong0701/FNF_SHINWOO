<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize">
        <BaseTabs>
            <BaseTab :name="$t('salary_formula')" >

                        <v-row no-gutters class="py-2" align="center" justify="center">
                        <v-col cols="12" lg="4">
                            <table style="width: 100%; height:100%" cellspacing="0" cellspading="0">
                                <tr>
                                    <td><BaseSelect :outlined="true"   item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany" > </BaseSelect></td>
                                    <td width="25px"><BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')"      @onclick="onSave" v-bind:disabled.sync="isProcessing" /></td>
                                </tr>
                            </table>
                            
                        </v-col>
                        </v-row>
                        <v-row no-gutters class="py-2 px-2">
                            <v-col cols="12">
                                <v-card-title class="subtitle-1 primary-gradient white--text py-1"  >
                                <span >{{ $t('salary_option')}}</span>
                                </v-card-title>
                            </v-col>
                        </v-row>

                        <BaseGridView :headertype="1" ref='idGrid'  
                            :height="250" :header="headerOption" :editable="true" :multiselect="false" @row-updated="cellChanged"
                        ></BaseGridView>


                        <v-row no-gutters class="py-2 px-2">
                            <v-col cols="12">
                                <v-card-title class="subtitle-1 primary-gradient white--text py-1"  >
                                <span >{{ $t('salary_allowance')}}</span>
                                </v-card-title>
                            </v-col>
                        </v-row>

                        <BaseGridView :headertype="1" ref='idGrid2'  
                            :height="400" :header="headerAllowance" :editable="true" :multiselect="false"
                        ></BaseGridView>
            </BaseTab>
        
            <BaseTab :name="$t('tax_rate')" >
                <v-row no-gutters class="px-0 py-0">
                    <v-col cols="12" lg="4">
                        <BaseSelect :outlined="true" item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany2"></BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="4">
                        <table style="width: 100%; height: 100%" cellspacing="0" cellpadding="0">
                            <tr>
                                <td style="width:30%"></td>
                                <td style="width:40%">
                                    <BaseSelect :outlined="true" :label="$t('tax_kind')" item-value="CODE" item-text="NAME" :lstData="lstTaxKind" v-model="selectedTaxKind"></BaseSelect>
                                </td>
                                <td style="width:30%"></td>
                            </tr>
                        </table>
                    </v-col>
                    <v-col cols="12" lg="4">
                        <table style="width: 100%; height: 100%" cellspacing="0" cellpadding="0">
                            <tr>
                                <td style="width:30%" align="center"></td>
                                <td style="width:10%" align="center"><BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" @onclick="onAddTax"></BaseButton></td>
                                <td style="width:10%" align="center"><BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" @onclick="onSaveTax"></BaseButton></td>
                                <td style="width:10%" align="center"><BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" @onclick="onDeleteTax"></BaseButton></td>
                                <td style="width:40%" align="center"></td>
                            </tr>
                        </table>
                        
                    </v-col>
                </v-row>
                <BaseGridView :headertype="1" ref="idGrid3"
                    :header="header3" :editable="true" :height="limitHeight">
                </BaseGridView>
            </BaseTab>
        </BaseTabs>
    </v-container>  
</template> 






<script>
    import Swal from 'sweetalert2/dist/sweetalert2.js'
    import 'sweetalert2/src/sweetalert2.scss'

  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
     
    },

    data: () => ({
        companyList:[],
        headerOption:[],
        headerAllowance:[],
        header2:[],
        header3:[],
        dataOption:[],
        lstTaxKind:[],

        selectedCompany: null,
        selectedCompany2: null,
        selectedTaxKind:null,

        dsoSalaryOption: {
            type: 'grid',
            selpro: 'hr_sel_8010075_salary_opt',
            updpro: 'hr_upd_8010075_salary_opt',
            elname:[ ]
        },

        dsoSalaryAllowance: {
            type: 'grid',
            selpro: 'hr_sel_8010075_salary_allow_v2',
            updpro: 'hr_upd_8010075_salary_allow_v2',
            elname:[  
                "_rowstatus", "PK", "MASTER_PK", "OPTION_CHOOSE", "CODE", "CAL_WT_YN", "CAL_OT_YN", "CAL_INS_YN", "CAL_IN_UNFIX_YN", "ALLOWANCE_PRO_RATE", "NO_WITH_NET_YN", "REMARK", "TCO_COMPANY_PK"
            ]
        },

        dsoTaxTable: {
            type: 'grid',
            selpro: 'hr_sel_8010075_tax',
            updpro: 'hr_upd_8010075_tax',
            elname: ["_rowstatus", "PK", "TAX_ID", "AMOUNT", "RATE", "REMARK", "TCO_COMPANY_PK", "TAX_KIND"]
        }

    }),

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 180 },
     
    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      this.selectedCompany2 = this.user.TCO_COMPANY_PK;
      this.createHeader();
    },

    watch: {
        selectedCompany(val) {
            this.onSearchOption();
            this.onSearchAllow();
        }, 

        selectedCompany2(val) {
            if (val && !!this.selectedTaxKind) {
                this.onSearchTax();
            }
        },

        selectedTaxKind(val) {
            console.log('This is here.');
            if (!!val && !!this.selectedCompany2) {
                this.onSearchTax();
            }
            
        },
        
    },

   
    methods: {

     
      
        async prepareCommonData(){
            this.getCompanyList();

            this.lstTaxKind = [
                {CODE: "01", NAME: this.$t("VN")},
                {CODE: "02", NAME: this.$t("OTHER")},
            ];
        },

        async createHeader(){

            await this.prepareCommonData();

            
            this.headerOption =[
                { title: ("select"),  field: "OPTION_CHOOSE",  editable: true, type: "boolean", width: 100},
                { title: ("name"),  field: "NAME",  editable: false, type: "", width: 200},
                { title: ("description"),  field: "DESCRIPTION",  editable: false, type: "", width: 1000},
            ];

            this.dataOption = [
                {_rowstatus: "", OPTION_CHOOSE: 'N', IDX: 1, NAME: this.$t('day_salary'), DESCRIPTION: `${this.$t('salary')} / 26 * ${this.$t('working_days')}` },
                {_rowstatus: "", OPTION_CHOOSE: 'N', IDX: 2, NAME: this.$t('month_salary'), DESCRIPTION: `${this.$t('salary')} / ${this.$t('days_in_month')} * ${this.$t('working_days')}` },
                {_rowstatus: "", OPTION_CHOOSE: 'N', IDX: 3, NAME: this.$t('month_salary 2'), DESCRIPTION: `${this.$t('salary')} / 26 * ${this.$t('working_days')} (${this.$t('if_working_days<=13')}) | ${this.$t('salary')} - ${this.$t('salary')}/26*(${this.$t('days_in_month')} - ${this.$t('working_days')}) (${this.$t('if_working_days>13')})` },
            ];

            this.headerAllowance =[
                { title: ("select"),  field: "OPTION_CHOOSE",  editable: true, type: "boolean", width: 100},
                { title: ("code"),  field: "CODE",  editable: false, type: "", width: 200},
                { title: ("name"),  field: "NAME",  editable: false, type: "", width: 200},
                
                { title: ("cal_wt_yn")           ,  field: "CAL_WT_YN",  editable: true, type: "boolean", width: 100},
                { title: ("cal_ot_yn")           ,  field: "CAL_OT_YN",  editable: true, type: "boolean", width: 100},
                { title: ("cal_ins_yn")          ,  field: "CAL_INS_YN",  editable: true, type: "boolean", width: 100},
                { title: ("cal_in_unfix_yn")     ,  field: "CAL_IN_UNFIX_YN",  editable: true, type: "boolean", width: 100},
                { title: ("allowance_pro_rate")  ,  field: "ALLOWANCE_PRO_RATE",  editable: true, type: "", width: 200},
                { title: ("remark")              ,  field: "REMARK",  editable: true, type: "", width: 400},
            ];

            this.header3 = [
                {title: ("tax_id"), field: "TAX_ID", editable: true, type: "", width: 100},
                {title: ("amount"), field: "AMOUNT", editable: true, type: "number", width: 100},
                {title: ("rate_(%)"), field: "RATE", editable: true, type: "number", width: 100},
                {title: ("tax_kind"), field: "TAX_KIND", editable: true, type: "list", datasource: {KEY: "CODE", VALUE: "NAME", data: this.lstTaxKind}, width: 100},
                {title: ("remark"), field: "REMARK", editable: true, type: "", width: 500}
            ];
            
            setTimeout(() => {
                this.onSearchOption();
                this.onSearchAllow();
                this.onSearchTax();
            }, 1000);
            


        },

        async getCompanyList() {
            this.companyList = await this._getCompanyByUser(this.user.PK);
        },

        cellChanged(args, data){
            let rowIdx = args.rowindex;
            let value = args.value;
            let datas = this.$refs.idGrid.getData();
            if(value == true || value == 'Y') {
                for(let i =0; i< datas.length; i++) {
                    if(i!=rowIdx) {
                        datas[i]["OPTION_CHOOSE"] = false;
                        datas[i]["_rowstatus"] = '';
                    } else {
                        datas[i]["_rowstatus"] = 'u';
                    }
                }
            } else {
                for(let i =0; i< datas.length; i++) {
                    if(i==rowIdx) {
                        datas[i]["_rowstatus"] = 'u';
                    } 
                }
            }
            this.$refs.idGrid.setDataSource(datas);
        },

        async onSearchOption() {
            let pa = [this.selectedCompany];
            this.dsoSalaryOption.para = pa;
            const result = await this._dsoCall(this.dsoSalaryOption, 'select', false)
            if(result && result.length > 0) {
                let opt = result[0]["OPTION_CHOOSE"];
                for(let i =0; i< this.dataOption.length; i++)  {
                    if(this.dataOption[i]["IDX"] == opt) {
                        this.dataOption[i]["OPTION_CHOOSE"] = 'Y';
                    }
                }
            } 
            this.$refs.idGrid.setDataSource(this.dataOption);
        },

        async onSearchAllow(){
            let pa = [this.selectedCompany];
            this.dsoSalaryAllowance.para = pa;

            this.$refs.idGrid2.onSearch(this.dsoSalaryAllowance);
        },
      
        async onSave(){
            let datas = this.$refs.idGrid.getData();
            let opt = datas.find(q => q["_rowstatus"] == 'u' || ( q["OPTION_CHOOSE"] == true || q["OPTION_CHOOSE"] == 'Y' ));
            
            if(opt && opt["_rowstatus"] == 'u') {
                let dso = {...this.dsoSalaryOption};
                dso.type = 'process';
                dso.para = [ opt["IDX"], this.selectedCompany ];
                const result = await this._dsoCall(dso, 'process', true)
                if(result && result.length > 0) {
                    await this.onSearchOption();
                }
            }

            await this.onSaveAllow();
        },

        async onSaveAllow(){
            let pa = [this.selectedCompany];
            this.dsoSalaryAllowance.para = pa;

            await this.$refs.idGrid2.onSave(this.dsoSalaryAllowance);
        },

        async onSearchTax() {
            let pa = [this.selectedCompany2, this.selectedTaxKind];
            this.dsoTaxTable.para = pa;
            this.$refs.idGrid3.onSearch(this.dsoTaxTable);
        },

        async onAddTax() {
            let newData = {PK: new Date(), _rowstatus: "i", USE_YN: "Y", TAX_KIND: this.selectedTaxKind};
            this.$refs.idGrid3.onAdd(newData);
        },

        async onSaveTax() {
            this.$refs.idGrid3.onSetAll("TCO_COMPANY_PK", this.selectedCompany2, false);
            this.dsoTaxTable.para = [this.selectedCompany2, this.selectedTaxKind];
            this.$refs.idGrid3.onSave(this.dsoTaxTable);
        },

        async onDeleteTax() {
            this.$refs.idGrid3.onSetAll("TCO_COMPANY_PK", this.selectedCompany, false);
            this.dsoTaxTable.para = [this.selectedCompany, this.selectedTaxKind];
            this.$refs.idGrid3.onDelete(this.dsoTaxTable);
        },


    } 


  }
</script>
