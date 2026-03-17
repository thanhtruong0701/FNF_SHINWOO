<template>
  <v-container fluid class="px-1 pt-1" v-resize="onResize">
    <v-row align="center" no-gutters>
      <v-col cols='12' lg='3' class="pl-4">
        <BaseSelect :label="$t('doc_type')" :outlined="true" v-model="selectedDocType" :lstData="lstDocType"  item-text="NAME" item-value="CODE" />
      </v-col>

      <v-col lg="9" cols="12" class="text-right pr-4">
          <v-row no-gutters>
              
              <v-spacer></v-spacer>
              <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')"  @onclick="onAdd" />

              <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')"  @onclick="onProcessConfirm('SAVE', onSave)" />

              <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')"  @onclick="onProcessConfirm('DELETE', onDelete)" />
          </v-row>
      </v-col>
    </v-row>
    <BaseGridView :headertype="1" ref='idGrid' :height="limitHeight" :header="header" :editable="true" ></BaseGridView>
  </v-container>
</template>

<script>

  import moment from "moment";
  export default {
    layout: 'default',
    middleware: 'user',

    components: {   },

    data: () => ({
      actionProcess: '',

      header: [],
      lstDocType:[],
      lstDocTypeGrid:[],
      selectedDocType: 'ALL',
      dso :{
          type: 'grid',
          selpro: 'EA_SEL_1320020_DOC_MSG',
          updpro: 'EA_UPD_1320020_DOC_MSG',
          elname: [
            "_rowstatus", "PK", "CODE", "NAME", "LNAME", "FNAME", "USE_YN" , "REMARK", "DOC_TYPE"
          ],
          requirecol: ["NAME"]
        }

    }),

    created() {

    },

    computed:
    {
      user: function () {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 220 }
    },



    mounted() {
      this.createHeader();
    },

    watch: {
        selectedDocType(val) {
            this.onSearch();
        }
    },

    methods:
    {
      async createHeader() {

        this.lstDocTypeGrid = await this.getDocType();

        this.lstDocType =  [...this.lstDocTypeGrid];
        this.lstDocType.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
        this.header =
        [
          { title: this.$t("DOC_TYPE"), field: "DOC_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstDocTypeGrid }, width: 200, fixed: true },
          { title: this.$t("code"), field: "CODE", editable: true, type: "", width: 100, fixed: true },
          { title: this.$t("NAME"), field: "NAME", editable: true, type: "", width: 200},
          { title: this.$t("LNAME"), field: "LNAME", editable: true, type: "", width: 200 },
          { title: this.$t("FNAME"), field: "FNAME", editable: true, type: "", width: 200 },
          { title: this.$t("USE_YN"), field: "USE_YN", editable: true, type: "boolean", width: 100 },
          { title: this.$t("remark"), field: "REMARK", editable: true, type: "", width: 600 },

        ];

        setTimeout(() => {
          this.onSearch();
        }, 500);
      },

      async getDocType() {
        const dso = {
          type: 'process',
          updpro: "ea_pro_1310010_doc_type",
          para: null
        }

        const result = await this._dsoCall(dso, 'process', false)
        if(result) {
          return result;
        } else {
          return [];
        }
      },

   
      async onSearch() {
        this.dso.para= [this.selectedDocType];       
        this.$refs.idGrid.onSearch(this.dso);
      },

      async onAdd() {
        let newData = { PK: new Date(), _rowstatus: 'i', USE_YN: "Y" };
        this.$refs.idGrid.onAdd(newData);
      },

      async onSave() {
        this.dso.para= [this.selectedDocType];
        this.$refs.idGrid.onSave(this.dso);
      },

      async onDelete() {
        this.dso.para= [this.selectedDocType];
        this.$refs.idGrid.onDelete(this.dso);
      },

    }
  }
</script>
