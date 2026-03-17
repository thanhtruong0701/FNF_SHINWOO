<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >
    <v-card>
        <hr-basic-filter :buttons='button1'
            @onsearch="onSearch"
            @onsave="onSave" 
            @orgchanged="orgchanged" 
          ></hr-basic-filter>
     
      <v-row no-gutters class="px-2 py-1">
        <v-col cols="12" lg="3" class="px-1 py-1">
          <BaseDatePicker month today v-model="month" outlined  :label="$t('work_month')" ></BaseDatePicker>
        </v-col>
        <v-col cols="12" lg="3" class="px-1 py-1">
          <BaseSelect outlined  item-value="CODE" item-text="NAME" :label="$t('have_holiday')" :lstData="haveHolidayList" v-model="selectedHaveHoliday"></BaseSelect>
        </v-col>
        <v-col cols="12" lg="3" class="px-1 py-1">
            <v-row no-gutters>
              <v-col cols="12" lg="8">
                  <BaseSelect outlined  item-value="CODE" item-text="NAME" :label="$t('set_data')" :lstData="setList" v-model="selectedSet"></BaseSelect>
              </v-col>
              <v-col cols="12" lg="2">
                <BaseCheckbox v-model="setColumnValue"  true-value="Y" false-value="N" />
              </v-col>
              <v-col cols="12" lg="2">
                  <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet"/>
              </v-col>
              
            </v-row>
        </v-col>
      </v-row>
    </v-card>
     <v-row no-gutters class="px-2 py-1">
      <BaseGridView :headertype="1" ref='idGrid'
        :editable="true"   :height="limitHeight"
        :showaggregates="true" :showstatusbar="true"
        :header="header" 
      ></BaseGridView>
    </v-row>
  </v-container>  
</template> 


<script>

  import moment from "moment";
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';


  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
        'hr-basic-filter' :HRBasicFilter ,
    },

    data: () => ({
      button1: ['search', 'save'],
      lstOrg:[],
      header:[],
      selectedOrg:null,
      month:'',
      enmID:'',
      selectedHaveHoliday:'-1',
      setColumnValue:'',
      selectedSet:'CLOSE_YN',
      dso: {
        type: 'grid',
        selpro: 'HR_SEL_1031130_HOLIDAY_AJUST',
        updpro: 'HR_UPD_1031130_HOLIDAY_AJUST',
        elname: [
          "_rowstatus", 'PK',"HOL_L1", "HOL_L2" , "HOL_NOTE", "HOL_FIX_BY_HAND",
        ]
      },

      
    }),

    created() {
     this.createHeader();
    },

    computed:
    {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 270 },
      haveHolidayList() {
      return [
        { CODE: '-1', NAME: this.$t('ALL') },
        { CODE: '0.1', NAME: this.$t('Y') },
        { CODE: '0', NAME: this.$t('N') },
        
      ]
      },
      setList() {
      return [
        { CODE: 'CLOSE_YN', NAME: this.$t('close_yn') },
        { CODE: 'HOL_FIX_BY_HAND', NAME: this.$t('fix_byhand') },
      ]
      },
    },

    methods: {

      
    async orgchanged(org_pk, org) {
      if (this.selectedCompany != org["TCO_COMPANY_PK"]) {
          this.selectedCompany = org["TCO_COMPANY_PK"];


          this.header=[
            { title: ("oraganization"), field: "ORG_NM", editable: false, type: "", width: 150, fixed: true },            
            { title: ("emp_id"), field: "EMP_ID", editable: false, type: "", width: 100, fixed: true },
            { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", width: 150 },
            { title: ("holiday(l1)"), field: "HOL_L1", editable: true, type: "", width: 150 },
            { title: ("holiday(l2)"), field: "HOL_L2", editable: true, type: "", width: 150 },
            { title: ("note"), field: "HOL_NOTE", editable: true, type: "" },
            { title: ("fix_byhand"), field: "HOL_FIX_BY_HAND", editable: true, type: "boolean" },
            { title: ("close_yn"), field: "CLOSE_YN", editable: true, type: "boolean" },
          ];
      }
    },
      async prepareCommonData(){
        this.lstOrg = await this._getOrgByUser(this.user.PK);
      },

      async createHeader(){
           await this.prepareCommonData();
      },

      async onSearch(p_search) {
        let pa = p_search;
        pa.push(this.month);
        pa.push(this.selectedHaveHoliday);
        this.dso.para = pa;
        this.$refs.idGrid.onSearch(this.dso);
      },
      
      async onSave(p_search){
        let pa = p_search;
        pa.push(this.month);
        pa.push(this.selectedHaveHoliday);
        this.dso.para = pa;
        this.$refs.idGrid.onSave(this.dso);
      },

      onSet(){
        let selectedIndex = this.$refs.idGrid.onSelectedIndex();
        if (selectedIndex && !Array.isArray(selectedIndex)) {
                    selectedIndex = [selectedIndex];
        }
        console.log(this.setColumnValue);
        let setValue = this.setColumnValue ;
        this.$refs.idGrid.onSet(this.selectedSet, setValue);
      },  
    }
  }
</script>