<template>
  <v-container fluid class="py-0">
    <v-row dense>
      <v-col md="12">
        <v-row dense>
          <v-col md="2">
            <BaseSelect :label="$t('org')" v-model="modelEmpSearch.lstOrg" :lstData="empList.orgList" item-value="PK" item-text="TEXT" />
          </v-col>
          <v-col md="2">
            <BaseInput :label="$t('emp_id_name')" v-model="modelEmpSearch.txtEmp" />
          </v-col>
          <v-col md="1">
            <BaseSelect :label="$t('status')" v-model="modelEmpSearch.lstStatus" :lstData="statusList" item-value="value" item-text="text" :text_all="$t('all')" />
          </v-col>
          <v-col md="2" class="d-flex justify-center">
            <BaseCheckbox :label="$t('access_time_group_yn')" v-model="modelEmpSearch.cbAccessTimeGroup" true-value="Y" false-value="N" />
          </v-col>
          <v-col md="1" class="d-flex justify-start">
            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('search')" />
          </v-col>
          <v-col md="2">
            <BaseSelect :label="$t('access_time_group')" v-model="modelEmp.lstAccessTimeGroup" :lstData="empList.accessTimeGroupList" item-value="CODE" item-text="NAME" :text_all="$t('none')" />
          </v-col>
          <v-col md="1" class="d-flex justify-start">
            <BaseButton icon_type="set" :btn_text="$t('set')" @onclick="onClick('set')" />
          </v-col>
          <v-col md="1" class="d-flex justify-end">
            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('save')" />
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col cols="12">
            <DataGridView 
              ref="grdEmp"
              :max_height="641"
              select_mode="Multiple"
              @cellClick="onClick('grdEmp')"
              sel_procedure="vs_sel_1110040_gat"
              upd_procedure="vs_upd_1110040_gat"
              :filter_paras="[
                this.modelEmpSearch.lstOrg,
                this.modelEmpSearch.txtEmp,
                this.modelEmpSearch.lstStatus,
                this.modelEmpSearch.cbAccessTimeGroup,
              ]" 
              :update_paras="[
                'PK', 'ACCESS_TIME_GROUP_CODE',
              ]"
              :header="[
                { 
                  dataField: 'ROWNUM', 
                  caption: $t('seq'), 
                  allowEditing: false 
                },
                {
                  dataField: 'EMP_ID',
                  caption: this.$t('emp_id'),
                  allowEditing: false,
                },
                {
                  dataField: 'FULL_NAME',
                  caption: this.$t('full_name'),
                  allowEditing: false,
                },
                {
                  dataField: 'ORG_NAME',
                  caption: this.$t('org_name'),
                  allowEditing: false,
                },
                {
                  dataField: 'ACCESS_TIME_GROUP_CODE',
                  caption: this.$t('access_time_group'),
                  allowEditing: true,
                  lookup: {
                    displayExpr: 'NAME',
                    valueExpr: 'CODE',
                    dataSource: this.grdEmpList.accessTimeGroupList,
                  },
                },
                {
                  dataField: 'PERMANENT_ADDR',
                  caption: this.$t('permanent_addr'),
                  allowEditing: false,
                },
                {
                  dataField: 'PRESENT_ADDR',
                  caption: this.$t('present_addr'),
                  allowEditing: false,
                },
                {
                  dataField: 'JOIN_DT',
                  caption: this.$t('join_dt'),
                  allowEditing: false,
                  dataType: 'date',
                  format: this.curLang.DATE_FORMAT,
                },
                {
                  dataField: 'LEFT_DT',
                  caption: this.$t('left_dt'),
                  allowEditing: false,
                  dataType: 'date',
                  format: this.curLang.DATE_FORMAT,
                },
                {
                  dataField: 'RESIGN',
                  caption: this.$t('resign'),
                  allowEditing: false,
                },
                {
                  dataField: 'JOB',
                  caption: this.$t('job'),
                  allowEditing: false,
                },
                {
                  dataField: 'POSITION',
                  caption: this.$t('position'),
                  allowEditing: false,
                },
                {
                  dataField: 'WORK_GROUP',
                  caption: this.$t('work_group'),
                  allowEditing: false,
                },
                {
                  dataField: 'EMP_TYPE',
                  caption: this.$t('emp_type'),
                  allowEditing: false,
                },
              ]" 
            />
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  data: () => ({
    empList: {
      orgList: [],
      accessTimeGroupList: [],
    },
    grdEmpList: {
      accessTimeGroupList: [],
    },
    modelEmpSearch: {
      lstOrg: null,
      txtEmp: null,
      lstStatus: null,
      cbAccessTimeGroup: "N",
    },
    modelEmp: {
      lstAccessTimeGroup: null,
    },
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },

    statusList() {
      return [
        { value: 'A', text: this.$t('active') },
        { value: 'R', text: this.$t('resign') }
      ]
    }
  },

  async created() {
    this.initDataList();
  },

  methods: {
    async initDataList() {
      this.empList.orgList = await this._getOrgByUser(this.user.PK);
      const lstAccessTimeGroup = await this._dsoCall({ type: "list", selpro: "vs_sel_1110040_gat_list" }, "select", false);
      this.empList.accessTimeGroupList = [...lstAccessTimeGroup];
      this.grdEmpList.accessTimeGroupList = [...lstAccessTimeGroup];
    },

    async onClick(pos) {
      switch (pos) {
        case 'search':
          this.$refs.grdEmp.loadData();
          break;
        case 'set':
          this.$refs.grdEmp.setCellSelected("ACCESS_TIME_GROUP_CODE", this.modelEmp.lstAccessTimeGroup);
          break;
        case 'save':
          this.$refs.grdEmp.saveData();
          break;
      }
    },
  },
};
</script>
