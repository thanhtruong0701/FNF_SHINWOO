<template>
    <v-container fluid class="px-0 pt-0" >
        <v-card outlined tile v-resize="onResize" >
            <v-row class="px-4 py-1" justify="center" align="center">
              <v-col cols="12" lg="3" class="py-1 px-1">
                  <BaseSelect  :outlined="true" item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany" > </BaseSelect>
              </v-col>

              <v-col cols="12" lg="3" class="py-1 px-1">
                  <BaseSelect  :outlined="true" item-value="PK" item-text="TEXT" :label="$t('period')" :lstData="periodList" v-model="selectPeriod" > </BaseSelect>
              </v-col>

              <v-col cols="12" lg="3" class="py-1 px-1">
                  <BaseDatePicker year default v-model="selectYear" outlined  :label="$t('year')"  class="px-0" :clearable="false"></BaseDatePicker>
              </v-col>

              <v-col cols="12" lg="3" class="py-1 px-1">
                  <v-row no-gutters>
                      <v-spacer></v-spacer>
                      <BaseButton btn_type="default" icon_type="close" :btn_text="$t('close')"         @onclick="actionProcess='CLOSE'; onProcessConfirm('CLOSE', onOpenClose)" v-bind:disabled.sync="isProcessing" />
                      <BaseButton btn_type="default" icon_type="open" :btn_text="$t('open')"           @onclick="actionProcess='OPEN'; onProcessConfirm('OPEN', onOpenClose)" v-bind:disabled.sync="isProcessing" />
                      <BaseButton btn_type="default" icon_type="confirm" :btn_text="$t('confirm')"     @onclick="actionProcess='CONFIRM'; onProcessConfirm('CONFIRM', onConfirm)" v-bind:disabled.sync="isProcessing" />
                      <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')"           @onclick="actionProcess='SAVE'; onProcessConfirm('SAVE', onSave)" v-bind:disabled.sync="isProcessing" />
                  </v-row>
              </v-col>
            </v-row>

            <BaseGridView :headertype="1" ref='idGrid'
                :editable="true" :fixselectionmode="'singlecell'"
                :height="limitHeight"
                :header="header"
                 :id="'idGrid'"  :customTables="['THR_CLOSE']" :menu_cd="'1031011'" allow-save-custom
            ></BaseGridView>
        </v-card>
   
    </v-container>  
</template> 






<script>

  import moment from "moment";
  import 'sweetalert2/src/sweetalert2.scss'

  export default {
    layout: 'default',
    middleware: 'user',

    components: {  },

    data: () => ({
      companyList: [],
      periodList:[],
      header:[],

      actionProcess: null,
      selectPeriod: null,
      selectedCompany: 'ALL',
      selectYear: null,

      isHeaderLoaded: false,

      dso:{
          type:'grid',
          selpro:'hr_sel_1031011_period_close',
          updpro:'hr_upd_1031011_period_close',
          elname: [
                'PK', 'WORK_MON', 'FROM_DT', 'TO_DT', "CLOSE_YN", 'KIND_OF_SALARY', 'TCO_COMPANY_PK', 'PERIOD', "TIMES"
            ],  
      },
    }),

    async created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        await this.createHeader();
    },



    computed:
    {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 220 }
    },



    mounted() {

    },

    watch:{
      selectedCompany(value)
      {
        if(value )
        {
            this.selectPeriod = null;
            this.getSalaryPeriod();
        }
      },
      selectYear(value)
      {
        if(value&&this.isHeaderLoaded)
        {
          this.onSearch();
        }
      },
      selectPeriod(value)
      {
        if(value &&this.isHeaderLoaded)
        {
          this.onSearch();
        }
      }
    },


    methods: {

        async prepareCommonData(){
            this.companyList = await this._getCompanyByUser(this.user.PK);
            await this.getSalaryPeriod();
        },

        async createHeader() {
            await this.prepareCommonData();

            this.header = [
                { title: ("company")        , field: "COMPANY_NM", editable: false, type: "", width: 400 },
                { title: ("work_mon")       , field: "WORK_MON", editable: false, type: "month" },
                { title: ("times")          , field: "TIMES", editable: false, type: "" },

                { title: ("from_dt")        , field: "FROM_DT", editable: true, type: "date" },
                { title: ("to_dt")          , field: "TO_DT", editable: true, type: "date" },

                { title: ("close_yn")       , field: "CLOSE_YN", editable: false, type: "boolean"},
                { title: ("confirm_yn")     , field: "CONFIRM_YN", editable: false, type: "boolean" },
                { title: ("period")         , field: "PERIOD", editable: false, type: "", visible: false},
                { title: ("close_dt")        , field: "CLOSE_DT", editable: false, type: "date" },
            ];

            this.isHeaderLoaded = true;

            await this.wait(2000);
            this.onSearch();
        },

        async getSalaryPeriod() {
            const dso = {
                type: 'list',
                selpro: 'hr_sel_1030010_sal_period',
                para: [ this.selectedCompany ]
            }
            const result = await this._dsoCall(dso, 'select', false)
            if(result) {
                this.periodList = result;
            } else {
                this.periodList = []
            }
        },


        async onSearch() {
            this.dso.para = [ this.selectedCompany, this.selectPeriod,  this.selectYear ];
            this.$refs.idGrid.onSearch(this.dso);
        },

        async onSave() {
            let dso = {...this.dso};
            dso.para = [ this.selectedCompany, this.selectPeriod,  this.selectYear ];
            dso.updpro='hr_upd_1031011_period_close'
            this.$refs.idGrid.onSave(dso);
        },

        async onOpenClose() {
            let selectedData = this.$refs.idGrid.onSelectedData();

            if(selectedData && !Array.isArray(selectedData))  {
                selectedData = [selectedData];
            }

            try {
                let pks = Array.from(new Set(Array.from(selectedData, x => x["PK"])));
                if(pks.includes(0)) {
                    this.showNotification("warning", this.$t("please_confirm_period"), '');
                    return;
                }
            } catch {}

            this.$refs.idGrid.onSet("CLOSE_YN", this.actionProcess === 'CLOSE' ? true : false, true);
            let dso = {...this.dso};
            dso.para = [ this.selectedCompany, this.selectPeriod,  this.selectYear ];
            dso.updpro='hr_upd_1031011_period_close'

            this.$refs.idGrid.onSave(dso);
        },

        async onConfirm(){
            this.$refs.idGrid.onSet("_rowstatus", 'u', true);
            let dso = {...this.dso};
            dso.para = [ this.selectedCompany, this.selectPeriod,  this.selectYear ];
            dso.updpro='hr_upd_1031011_period_close'

            this.$refs.idGrid.onSave(dso);
        },
    }
  }
</script>
